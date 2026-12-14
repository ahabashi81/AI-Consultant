import { Fragment } from "react";
import { trajectory, trajectoryTo, usdText, sarText, pricingBenchmarks, pricingSources, sarK, usdK, annualCost as annualCostOf, swotThreatSources, landscapeSource, aiShareRefs, demandDrivers, regionShare, fastestGrowing, targetPriority, competitorGroups, competitorMap, competitorMapGroups, type BenchmarkSource } from "@/lib/ai-market-study2";
import { loadStudy } from "@/lib/study-db";
import { CompetitorMap } from "@/components/competitor-map";
import { TrendBars, SuggestedBars, SectorDonut, TeamCostBars } from "@/components/study2-charts";

export const metadata = { title: "AI Consultation Market Study" };

const sections = [{ id: "summary", label: "Executive summary" }, { id: "benchmarks", label: "KSA AI market benchmarks" }, { id: "sizing", label: "Market sizing: TAM, SAM, SOM" }, { id: "entities", label: "Target entities by sector" }, { id: "offerings", label: "AI consulting offerings" }, { id: "team", label: "Team & operating costs" }, { id: "swot", label: "SWOT" }, { id: "landscape", label: "Market landscape" }];

const sorted = (s: BenchmarkSource) => [...s.points].sort((a, b) => a.year - b.year);

export const dynamic = "force-dynamic";

export default function AiMarketStudy2() {
  const study = loadStudy();
  const { sources: benchmarkSources, packages, team, swot, sectors: targetEntities, named: namedEntities } = study;
  const shareOf = study.shareByYear;
  const ON_DEMAND_UTILIZATION = study.util;
  const annualCost = (t: (typeof team)[number]) => annualCostOf(t, study.util);
  // TAM: Saudi software consulting market (Credence, 2027) × AI share, then fixed growth a year.
  const credence = benchmarkSources.find((x) => x.id === "credence");
  const swMarketUsdM = (y: number) => (credence ? trajectoryTo(credence, y, y)[0]?.usdM ?? 0 : 0);
  const tamBaseUsdM = (swMarketUsdM(2027) * study.aiShareSw) / 100; // 2027 base
  const suggested = [2027, 2028, 2029, 2030].map((y) => ({ year: y, marketUsdM: swMarketUsdM(y), share: study.aiShareSw, usdM: tamBaseUsdM * Math.pow(1 + study.tamGrowth / 100, y - 2027) }));
  const sugFirst = suggested[0], sugLast = suggested[suggested.length - 1];
  const approxSar = (usdM: number) => `≈ SAR ${((usdM * 3.75) / 1000).toFixed(1)}B`;
  const EXISTING_CLIENTS = study.clients;
  const tam27 = sugFirst.usdM * 3.75, tam30 = sugLast.usdM * 3.75; // SAR millions
  const cons27 = swMarketUsdM(2027) * 3.75; // SAR millions
  // SAM: target entities × share buying per year × engagements per buyer × market price.
  const samOf = (y: number) => (study.samEntities * (study.buyRate[y] / 100) * study.engPerBuyer[y] * study.marketPriceK[y]) / 1000; // SAR millions
  const SAM_27_SAR_M = samOf(2027), sam30 = samOf(2030);
  const samShare = SAM_27_SAR_M / tam27;
  // SOM: engagements Nabeh wins × our average price.
  const avgDealK = study.ourPriceK; // Nabeh average price per engagement (Settings)
  const deals27 = study.som27Deals;
  const SOM_30_DEALS = study.som30Deals;
  const SOM_27_SAR_M = (deals27 * avgDealK) / 1000;
  const som30 = (SOM_30_DEALS * avgDealK) / 1000;
  const sarS = (m: number) => (m >= 1000 ? `SAR ${(m / 1000).toFixed(2)}B` : `SAR ${m >= 100 ? m.toFixed(0) : m.toFixed(1)}M`);
  const ringYears = [
    { year: 2027, caption: "Launch year", size: 260, tam: sarS(tam27), sam: sarS(SAM_27_SAR_M), som: sarS(SOM_27_SAR_M) },
    { year: 2030, caption: "Target year", size: 300, tam: sarS(tam30), sam: sarS(sam30), som: sarS(som30) },
  ];
  const ringLinks = [
    { title: "Scale", chips: [`TAM ×${(tam30 / tam27).toFixed(1)}`, `SOM ×${(som30 / SOM_27_SAR_M).toFixed(1)}`, `${deals27} → ${SOM_30_DEALS} engagements`],
      text: `Nabeh grows faster than the market: repeat work from existing clients plus new large entities each year.` },
  ];
  const coreMonthly = team.filter((t) => t.kind === "core").reduce((a, t) => a + t.monthlySar, 0);
  const onDemand = team.filter((t) => t.kind === "ondemand");
  const onDemandEach = onDemand[0]?.monthlySar ?? 0;
  const onDemandAll = onDemand.reduce((a, t) => a + t.monthlySar, 0);
  const onDemandYear = onDemand.reduce((a, t) => a + annualCost(t), 0);
  const utilPct = Math.round(ON_DEMAND_UTILIZATION * 100);
  // Executive summary economics (SAR). 2030 cost grows with engagements (57 vs 2027's count).
  const cost27 = coreMonthly * 12 + onDemandYear;
  const rev27 = SOM_27_SAR_M * 1_000_000, rev30 = som30 * 1_000_000;
  const cost30 = cost27 * (SOM_30_DEALS / deals27);
  const profit27 = rev27 - cost27, profit30 = rev30 - cost30;
  const m = (v: number) => `SAR ${(v / 1_000_000).toFixed(2)}M`;
  const um = (v: number) => `$${(v / 3.75 / 1_000_000).toFixed(2)}M`;
  const pct = (a: number, b: number) => `${Math.round((a / b) * 100)}%`;
  const bars = [
    { year: 2027, v: [rev27, cost27, profit27] },
    { year: 2030, v: [rev30, cost30, profit30] },
  ];
  const barMax = rev30;
  const barCol = ["#7C6BF0", "#F29B6B", "#3DBE87"];

  return (
    <div className="cco">
      <header className="cco-hero">
        <span className="cco-eyebrow">Market study · Saudi Arabia · 2026</span>
        <h1>AI Consultation Market Study: Saudi Arabia</h1>
        <p>How big is the Saudi AI market today, how fast is it growing, and how much of it is relevant to AI advisory? Built step by step from published market research.</p>
      </header>

      <nav className="cco-nav" aria-label="Study sections">
        {sections.map((s, i) => <a key={s.id} href={`#${s.id}`}><span>{i + 1}</span>{s.label}</a>)}
      </nav>

      <section id="summary" className="cco-section">
        <h2 className="cco-h2"><span>01</span>Executive summary</h2>
        <div className="ex-card ex-compact">
          <div className="ex-grid">
            <div className="ex-lbl ex-span3">The market in 2027</div>
            <div className="ex-t"><div className="ex-top"><span className="ex-tag">TAM</span>Saudi AI consulting</div><b>{sarS(tam27)}</b><small>{tam27 / 3.75 >= 1000 ? `$${(tam27 / 3750).toFixed(2)}B` : `$${(tam27 / 3.75).toFixed(0)}M`}</small></div>
            <div className="ex-t"><div className="ex-top"><span className="ex-tag">SAM</span>Reachable market</div><b>{sarS(SAM_27_SAR_M)}</b><small>${(SAM_27_SAR_M / 3.75).toFixed(0)}M</small></div>
            <div className="ex-t ex-gold"><div className="ex-top"><span className="ex-tag">SOM</span>Our revenue</div><b>{sarS(SOM_27_SAR_M)}</b><small>{um(rev27)} · ~{deals27} engagements</small></div>
            <div className="ex-lbl ex-span3">Our economics</div>
            <div className="ex-t"><div className="ex-top">Consulting cost 2027</div><b>{m(cost27)}</b><small>{um(cost27)} · team {sarK(coreMonthly * 12)} + experts {sarK(onDemandYear)}</small></div>
            <div className="ex-t ex-p"><div className="ex-top">Profit 2027</div><b>{m(profit27)}</b><small>{um(profit27)} · {pct(profit27, rev27)} margin</small></div>
            <div className="ex-t ex-mini">
              <div className="ex-top">Revenue, cost and profit (SAR M)<span className="ex-mini-key"><i className="k27" />2027<i className="k30" />2030</span></div>
              {["Revenue", "Cost", "Profit"].map((lab, i) => (
                <div key={lab} className="ex-mini-row">
                  <span className="ex-mini-l">{lab}</span>
                  <div className="ex-mini-bars">
                    <div className="ex-mini-bar k27" style={{ width: `${(bars[0].v[i] / barMax) * 100}%`, background: barCol[i] }} />
                    <div className="ex-mini-bar k30" style={{ width: `${(bars[1].v[i] / barMax) * 100}%`, background: barCol[i] }} />
                  </div>
                  <span className="ex-mini-v">{(bars[0].v[i] / 1e6).toFixed(1)} → <b>{(bars[1].v[i] / 1e6).toFixed(1)}</b></span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="benchmarks" className="cco-section">
        <h2 className="cco-h2"><span>02</span>KSA AI market benchmarks</h2>

        {(() => {
          const feat = benchmarkSources.find((x) => x.id === "credence");
          const rest = [...benchmarkSources].filter((x) => x.id !== "credence").sort((a, b) => a.cagr - b.cagr);
          const featPath = feat ? trajectoryTo(feat, 2026, 2030) : [];
          return (
            <>
              <div className="bm-top">
                {feat && (
                  <div className="bm-feat" style={{ "--bm-c": feat.color } as React.CSSProperties}>
                    <div className="bm-feat-head">
                      <span className="bm-feat-k">Consulting market</span>
                      <h3>{feat.scope} in Saudi Arabia</h3>
                      <span className="bm-mini-cagr bm-feat-cagr"><b>{feat.cagr.toFixed(2)}%</b> CAGR</span>
                    </div>
                    <TrendBars data={featPath} color={feat.color} line={feat.color} height={180} compact />
                    <a className="bm-link" href={feat.url} target="_blank" rel="noreferrer">{feat.site} · {feat.published}</a>
                  </div>
                )}
                <div className="bm-ai">
                  <span className="bm-ai-k">Our market</span>
                  <h3>AI consulting market in Saudi Arabia, 2027–2030</h3>
                  <small className="bm-ai-sub">+{study.tamGrowth}% a year</small>
                  <SuggestedBars data={suggested} height={158} />
                </div>
              </div>
              <div className="bm-mini-row">
                {rest.map((s) => (
                  <div key={s.id} className="bm-mini" style={{ "--bm-c": s.color } as React.CSSProperties}>
                    <div className="bm-mini-head">
                      <span className="bm-scope">{s.scope}</span>
                      <span className="bm-mini-cagr"><b>{s.cagr.toFixed(1)}%</b> CAGR</span>
                    </div>
                    <TrendBars data={trajectoryTo(s, 2026, 2030)} color={s.color} line={s.color} height={150} compact />
                    <a className="bm-link" href={s.url} target="_blank" rel="noreferrer">{s.site} · {s.published}</a>
                  </div>
                ))}
              </div>
            </>
          );
        })()}
      </section>

      <section id="sizing" className="cco-section">
        <h2 className="cco-h2"><span>03</span>Market sizing: TAM, SAM and SOM</h2>

        <div className="sx-card sx-flow sx-flow-2 sx-light">
          {ringYears.map((y, i) => (
            <div key={y.year} className="sx-flow-part">
              <div className="sx-year">
                <span className="sx-year-pill">{y.year}</span>
                <span className="sx-year-cap">{y.caption}</span>
                <svg viewBox="0 0 320 320" className="sx-rings" style={{ maxWidth: y.size }} aria-hidden>
                  <circle cx="160" cy="160" r="156" fill="#382E68" />
                  <circle cx="160" cy="206" r="110" fill="#5B4BC4" />
                  <circle cx="160" cy="254" r="62" fill={y.som ? "#8A72FB" : "rgba(138,114,251,.25)"} strokeDasharray={y.som ? undefined : "6 5"} stroke={y.som ? undefined : "#C4B5FD"} strokeWidth={y.som ? 0 : 2} />
                  <text x="160" y="40" textAnchor="middle" className="sx-ring-t">TAM</text>
                  <text x="160" y="64" textAnchor="middle" className="sx-ring-v">{y.tam}</text>
                  <text x="160" y="130" textAnchor="middle" className="sx-ring-t">SAM</text>
                  <text x="160" y="154" textAnchor="middle" className="sx-ring-v">{y.sam}</text>
                  <text x="160" y="246" textAnchor="middle" className="sx-ring-t">SOM</text>
                  <text x="160" y="270" textAnchor="middle" className={y.som ? "sx-ring-v" : "sx-ring-v sx-ring-pre"}>{y.som ?? "Pre-launch"}</text>
                </svg>
              </div>
              {i < ringLinks.length && (
                <div className="sx-link sx-scale">
                  <span className="sx-scale-k">{ringLinks[i].title} · 2027 → 2030</span>
                  <div className="sx-scale-row"><b>×{(tam30 / tam27).toFixed(1)}</b><span>TAM</span></div>
                  <div className="sx-scale-row"><b>×{(som30 / SOM_27_SAR_M).toFixed(1)}</b><span>SOM</span></div>
                  <div className="sx-scale-row"><b>{deals27} → {SOM_30_DEALS}</b><span>engagements</span></div>
                  <span className="sx-link-arrow">→</span>
                </div>
              )}
            </div>
          ))}
          <div className="sx-logic">
            <div><b style={{ color: "#6A85FF" }}>TAM</b><span>Saudi software consulting market {sarS(cons27)} (2027, Credence) × {study.aiShareSw}% AI share, then +{study.tamGrowth}% a year (Credence CAGR).</span></div>
            <div><b style={{ color: "#8A72FB" }}>SAM</b><span>{study.samEntities} entities × {study.buyRate[2027]}% buying × {study.engPerBuyer[2027]} engagement{study.engPerBuyer[2027] === 1 ? "" : "s"} × SAR {study.marketPriceK[2027]}K (2027).</span></div>
            <div><b style={{ color: "#C4B5FD" }}>SOM</b><span>{deals27} engagements (~{Math.round((deals27 / EXISTING_CLIENTS) * 100)}% of our {EXISTING_CLIENTS} clients) × SAR {Math.round(avgDealK)}K per engagement.</span></div>
          </div>
          {(() => {
            const r = aiShareRefs, max = 30, pos = (v: number) => `${(v / max) * 100}%`;
            return (
              <div className="ws">
                <div className="ws-head"><b>Why {study.aiShareSw}% AI share?</b><span>Our assumption, placed inside the range that published references give.</span></div>
                <div className="ws-track">
                  <div className="ws-band" style={{ left: pos(r.low.v), width: `${((r.high.v - r.low.v) / max) * 100}%` }} />
                  <div className="ws-pt" style={{ left: pos(r.low.v) }}><i /><b>{r.low.v}%</b><a href={r.low.url} target="_blank" rel="noreferrer">{r.low.k}</a></div>
                  <div className="ws-pt ws-us" style={{ left: pos(study.aiShareSw) }}><i /><b>{study.aiShareSw}%</b><span>Nabeh study</span></div>
                  <div className="ws-pt" style={{ left: pos(r.high.v) }}><i /><b>{r.high.v}%</b><a href={r.high.url} target="_blank" rel="noreferrer">{r.high.k}</a></div>
                </div>
                <div className="ws-why">
                  <div><em>↑</em><span>{r.credence.up}: above the low end.</span></div>
                  <div><em>↓</em><span>{r.credence.down}: closer to the low end than the high.</span></div>
                  <a href={r.credence.url} target="_blank" rel="noreferrer">Credence Research, 2026</a>
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      <section id="entities" className="cco-section">
        <h2 className="cco-h2"><span>04</span>Target entities by sector</h2>
        <div className="card sz-entities">
          <SectorDonut data={targetEntities} />
        </div>
        <details className="card pk-fold te-fold">
          <summary><span className="card-title">Full list of {namedEntities.length} named entities by sector</span><i aria-hidden /></summary>
          <p className="pk-src-sub">Highlighted = in Nabeh&apos;s own 92-entity priority list. Every entity links to the public list it comes from. Full details on the <a href="/entities">Entities in Saudi Arabia</a> page.</p>
          <div className="te-groups">
            {targetEntities.map((g) => {
              const list = namedEntities.filter((e) => e.sector === g.key);
              return (
                <div key={g.key} className="te-group">
                  <h4>{g.name} <span>{list.length}</span></h4>
                  <ul>
                    {list.map((e) => (
                      <li key={e.name} className={e.priority ? "te-prio" : undefined}>
                        {e.url ? <a href={e.url} target="_blank" rel="noreferrer">{e.name}</a> : <span>{e.name}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </details>

      </section>

      <section id="offerings" className="cco-section">
        <h2 className="cco-h2"><span>05</span>AI consulting offerings</h2>

        <div className="pk-grid">
          {packages.map((p, i) => (
            <div key={p.name} className="pk-card" style={{ "--c": p.color } as React.CSSProperties}>
              <div className="pk-head">
                <span className="pk-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="pk-dur">{p.duration}</span>
              </div>
              <h3>{p.name}</h3>
              <div className="pk-price"><b>{p.sar}</b><small>{p.usd}</small></div>
            </div>
          ))}
        </div>

        <details className="card pk-fold">
          <summary><span className="card-title">Pricing logic, market benchmarks &amp; sources</span><i aria-hidden /></summary>
          <div className="pk-fold-part">
            <h3 className="card-title">Pricing logic &amp; market benchmarks</h3>
            <p className="card-sub">Public reference prices inform the range; service-specific fees above are our indicative positioning for a defined consulting engagement.</p>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Benchmark</th><th>Public reference price</th><th>How it informs our estimate</th></tr></thead>
                <tbody>
                  {pricingBenchmarks.map((b) => (
                    <tr key={b.benchmark}><td><b>{b.benchmark}</b></td><td className="pk-bench-price">{b.price}</td><td>{b.informs}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="pk-fold-part">
            <h3 className="card-title">Sources</h3>
            <p className="pk-src-sub">Reference websites used to shape the pricing benchmarks and service scope.</p>
            <div className="pk-src-list">
              {pricingSources.map((r) => (
                <a key={r.url} href={r.url} target="_blank" rel="noreferrer"><strong>{r.label} ↗</strong><span>{r.note}</span></a>
              ))}
            </div>
          </div>
        </details>
      </section>

      <section id="team" className="cco-section">
        <h2 className="cco-h2"><span>06</span>Team &amp; initial operating costs</h2>

        <div className="tm-stats tm-stats-4">
          <div className="tm-stat" style={{ "--c": "#5B4BC4" } as React.CSSProperties}>
            <span>Core team · per month</span><b>{sarK(coreMonthly)}</b><small>{usdK(coreMonthly)}</small>
            <em>Lead full time + PM and BA at 25%</em>
          </div>
          <div className="tm-stat" style={{ "--c": "#382E68" } as React.CSSProperties}>
            <span>Core team · per year</span><b>{sarK(coreMonthly * 12)}</b><small>{usdK(coreMonthly * 12)}</small>
            <em>{sarK(coreMonthly)} × 12 months</em>
          </div>
          <div className="tm-stat" style={{ "--c": "#E07B39" } as React.CSSProperties}>
            <span>On-demand expert · per month</span><b>{sarK(onDemandEach)}</b><small>{usdK(onDemandEach)}</small>
            <em>Only when engaged · up to {sarK(onDemandAll)} if all {onDemand.length} are active</em>
          </div>
          <div className="tm-stat" style={{ "--c": "#B5541A" } as React.CSSProperties}>
            <span>On-demand experts · per year</span><b>{sarK(onDemandYear)}</b><small>{usdK(onDemandYear)}</small>
            <em>{onDemand.length} experts × {sarK(onDemandEach)} × 12 months, used {utilPct}% of the time</em>
          </div>
        </div>

        <div className="card tm-card">
          <div className="tm-card-head">
            <div>
              <h3 className="card-title">Monthly cost by role</h3>
              <p className="card-sub">SAR per month, with US dollars below</p>
            </div>
            <div className="tm-legend"><span><i style={{ background: "#5B4BC4" }} />Core team</span><span><i style={{ background: "#E07B39" }} />On-demand (when engaged)</span></div>
          </div>
          <TeamCostBars data={team} />
        </div>
      </section>

      <section id="swot" className="cco-section">
        <h2 className="cco-h2"><span>07</span>SWOT: where Nabeh stands</h2>
        <div className="sw-grid">
          <div /><div className="sw-ax">Helpful</div><div className="sw-ax">Harmful</div>
          {[0, 1].map((row) => (
            <Fragment key={row}>
              <div className="sw-ax sw-vx">{row === 0 ? "Internal" : "External"}</div>
              {swot.slice(row * 2, row * 2 + 2).map((q) => (
                <div key={q.key} className={`sw-q sw-${q.key}`}>
                  <h3><b>{q.key}</b>{q.title}</h3>
                  {q.items.map((it) => (
                    <div key={it.chip} className="sw-it">
                      <span className="sw-chip">{it.chip}</span>
                      <span>{it.url ? <a href={it.url} target="_blank" rel="noreferrer">{it.text}</a> : it.text}</span>
                    </div>
                  ))}
                </div>
              ))}
            </Fragment>
          ))}
          <div className="sw-hub">NET POSITION<strong>GO</strong></div>
        </div>
        <details className="card pk-fold">
          <summary>Threat sources</summary>
          <ul className="sw-src">{swotThreatSources.map((r) => <li key={r.url}><a href={r.url} target="_blank" rel="noreferrer">{r.label}</a></li>)}</ul>
        </details>
      </section>

      <section id="landscape" className="cco-section">
        <h2 className="cco-h2"><span>08</span>Market landscape</h2>
        <div className="ls-grid">
          <div className="ls-card ls-drivers">
            <h3 className="ls-h">Demand drivers</h3>
            <div className="ls-stats">
              {demandDrivers.map((d) => <div key={d.t} className="ls-stat"><b>{d.v}</b><span>{d.t}</span><small>{d.s}</small></div>)}
            </div>
          </div>

          <div className="ls-card ls-target">
            <h3 className="ls-h">Target sectors</h3>
            <div className="ls-who">
              <div className="ls-who-i"><b>33%</b><span>Government &amp; public sector</span></div>
              <div className="ls-who-i"><b>71%</b><span>Large enterprises</span></div>
            </div>
            <div className="ls-sub">Spend by region</div>
            <div className="ls-region">{regionShare.map((r) => <div key={r.k} style={{ flex: r.v, background: r.c }} className={r.v < 10 ? "ls-dark" : ""}><b>{r.v}%</b>{r.k}</div>)}</div>
            <div className="ls-sub">Fastest-growing (CAGR)</div>
            <div className="ls-fast">{fastestGrowing.map((f) => <div key={f.k}><span>{f.k}</span><i style={{ width: `${(f.v / 14) * 100}%` }} /><b>{f.v}%</b></div>)}</div>
          </div>

          <div className="ls-card ls-prio">
            <h3 className="ls-h">Nabeh priority</h3>
            <ol className="ls-prio-l">{targetPriority.map((t) => <li key={t.n}><em>{t.n}</em><div><b>{t.k}</b><small>{t.why}</small></div></li>)}</ol>
          </div>
        </div>

        <div className="ls-comp cm-wrap">
          <div className="cm-map">
            <h3 className="ls-h">Competitive landscape</h3>
            <CompetitorMap />
          </div>
          <div className="cm-side">
            {competitorMapGroups.map((g) => (
              <div key={g.id} className="cm-grp" style={{ "--ls-c": g.c } as React.CSSProperties}>
                <span className="cm-grp-k"><i />{g.k}</span>
                <div className="ls-chips">{competitorMap.filter((c) => c.g === g.id).map((c) => <span key={c.n}>{c.n}</span>)}</div>
              </div>
            ))}
            <div className="cm-us-box">
              <span className="cm-grp-k"><i className="cm-us-dot" />Nabeh: the open gap</span>
              <p>Specialist AI advisory with enterprise credibility at market price (SAR {avgDealK}K per engagement), well below the global firms. Vendor-neutral, NAII-focused.</p>
            </div>
            <small className="cm-note">Placement is a qualitative reading, not measured data.</small>
          </div>
        </div>
        <a className="ls-src" href={landscapeSource.url} target="_blank" rel="noreferrer">Source: {landscapeSource.label}</a>
      </section>
    </div>
  );
}
