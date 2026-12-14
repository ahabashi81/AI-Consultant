import { Fragment } from "react";
import { trajectory, trajectoryTo, consultingSuggested as suggestedOf, usdText, sarText, pricingBenchmarks, pricingSources, sarK, usdK, annualCost as annualCostOf, swotThreatSources, type BenchmarkSource } from "@/lib/ai-market-study2";
import { loadStudy } from "@/lib/study-db";
import { TrendBars, SuggestedBars, SectorDonut, TeamCostBars } from "@/components/study2-charts";

export const metadata = { title: "AI Consultation Market Study" };

const sections = [{ id: "summary", label: "Executive summary" }, { id: "benchmarks", label: "KSA AI market benchmarks" }, { id: "sizing", label: "Market sizing: TAM, SAM, SOM" }, { id: "entities", label: "Target entities by sector" }, { id: "offerings", label: "AI consulting offerings" }, { id: "team", label: "Team & operating costs" }, { id: "swot", label: "SWOT" }];

const sorted = (s: BenchmarkSource) => [...s.points].sort((a, b) => a.year - b.year);

export const dynamic = "force-dynamic";

export default function AiMarketStudy2() {
  const study = loadStudy();
  const { sources: benchmarkSources, packages, team, swot, sectors: targetEntities, named: namedEntities } = study;
  const shareOf = study.shareByYear;
  const ON_DEMAND_UTILIZATION = study.util;
  const annualCost = (t: (typeof team)[number]) => annualCostOf(t, study.util);
  const consultingSuggested = (a: number, b: number) => suggestedOf(a, b, benchmarkSources, shareOf);
  const suggested = consultingSuggested(2026, 2030);
  const tamChosen = benchmarkSources.filter((s) => s.inTam);
  const tamMarkets = (tamChosen.length ? tamChosen : benchmarkSources.filter((s) => s.id !== "gov")).map((s) => s.scope);
  const sugFirst = suggested[0], sugLast = suggested[suggested.length - 1];
  const approxSar = (usdM: number) => `≈ SAR ${((usdM * 3.75) / 1000).toFixed(1)}B`;
  // Market sizing (2027 and 2030) from the AI consulting market in section 1.
  const EXISTING_CLIENTS = study.clients;
  const SAM_27_SAR_M = study.sam27; // SAR millions (Settings)
  const SOM_27_SAR_M = study.som27; // SAR millions (Settings)
  const SOM_30_DEALS = study.som30Deals; // engagements in 2030 (Settings)
  const [c27, c30] = [consultingSuggested(2027, 2027)[0].usdM, consultingSuggested(2030, 2030)[0].usdM];
  const tam27 = c27 * 3.75, tam30 = c30 * 3.75; // SAR millions
  const samShare = SAM_27_SAR_M / tam27;
  const sam30 = tam30 * samShare;
  const avgDealK = packages.reduce((a, p) => a + (p.sarLowK + p.sarHighK) / 2, 0) / packages.length;
  const deals27 = Math.round((SOM_27_SAR_M * 1000) / avgDealK);
  const som30 = (SOM_30_DEALS * avgDealK) / 1000;
  const sarS = (m: number) => (m >= 1000 ? `SAR ${(m / 1000).toFixed(2)}B` : `SAR ${m >= 100 ? m.toFixed(0) : m.toFixed(1)}M`);
  const tam26 = consultingSuggested(2026, 2026)[0].usdM * 3.75, sam26 = tam26 * samShare;
  const ringYears = [
    { year: 2026, caption: "Market today", size: 230, tam: sarS(tam26), sam: sarS(sam26), som: null as string | null },
    { year: 2027, caption: "Launch year", size: 260, tam: sarS(tam27), sam: sarS(SAM_27_SAR_M), som: sarS(SOM_27_SAR_M) },
    { year: 2030, caption: "Target year", size: 300, tam: sarS(tam30), sam: sarS(sam30), som: sarS(som30) },
  ];
  const ringLinks = [
    { title: "Launch", chips: [`Market +${Math.round((tam27 / tam26 - 1) * 100)}%`, `~${deals27} engagements`],
      text: `Nabeh enters with its ${EXISTING_CLIENTS} existing clients: about 1 in ${Math.round(EXISTING_CLIENTS / deals27)} buys an AI engagement in year one.` },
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
          <div className="ex-g">
            <div>
              <div className="ex-lbl">The market in 2027</div>
              <div className="ex-r3">
                <div className="ex-t"><div className="ex-top"><span className="ex-tag">TAM</span>Saudi AI consulting</div><b>{sarS(tam27)}</b><small>{tam27 / 3.75 >= 1000 ? `$${(tam27 / 3750).toFixed(2)}B` : `$${(tam27 / 3.75).toFixed(0)}M`}</small></div>
                <div className="ex-t"><div className="ex-top"><span className="ex-tag">SAM</span>Reachable market</div><b>{sarS(SAM_27_SAR_M)}</b><small>${(SAM_27_SAR_M / 3.75).toFixed(0)}M</small></div>
                <div className="ex-t ex-gold"><div className="ex-top"><span className="ex-tag">SOM</span>Our revenue</div><b>{sarS(SOM_27_SAR_M)}</b><small>{um(rev27)} · ~{deals27} engagements</small></div>
              </div>
              <div className="ex-r2">
                <div className="ex-t"><div className="ex-top">Consulting cost 2027</div><b>{m(cost27)}</b><small>{um(cost27)} · team {sarK(coreMonthly * 12)} + experts {sarK(onDemandYear)}</small></div>
                <div className="ex-t ex-p"><div className="ex-top">Profit 2027</div><b>{m(profit27)}</b><small>{um(profit27)} · {pct(profit27, rev27)} margin</small></div>
              </div>
            </div>
            <div className="ex-chart">
              <div className="ex-lbl">Revenue, cost and profit (SAR M)</div>
              <svg viewBox="0 0 360 150" width="100%" role="img" aria-label="Revenue, cost and profit 2027 and 2030">
                <line x1="20" y1="128" x2="350" y2="128" stroke="rgba(255,255,255,.25)" />
                {bars.map((g, gi) => (
                  <g key={g.year}>
                    {g.v.map((v, i) => {
                      const h = (v / barMax) * 105, x = 45 + gi * 165 + i * 35;
                      return (
                        <g key={i}>
                          <rect x={x} y={128 - h} width={30} height={h} rx={3} fill={barCol[i]} />
                          <text x={x + 15} y={123 - h} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">{(v / 1_000_000).toFixed(2)}</text>
                        </g>
                      );
                    })}
                    <text x={95 + gi * 165} y={144} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">{g.year}</text>
                  </g>
                ))}
              </svg>
              <div className="ex-legend"><span><i style={{ background: barCol[0] }} />Revenue</span><span><i style={{ background: barCol[1] }} />Cost</span><span><i style={{ background: barCol[2] }} />Profit</span></div>
            </div>
          </div>
          <p className="ex-note">TAM, SAM, SOM from section 3; cost from section 6. 2030 cost grows with the work ({SOM_30_DEALS} engagements vs ~{deals27} in 2027). Team cost only, no sales, marketing or office overhead.</p>
        </div>
      </section>

      <section id="benchmarks" className="cco-section">
        <h2 className="cco-h2"><span>02</span>KSA AI market benchmarks</h2>

        <div className="bm-sources bm-sources-3">
          {benchmarkSources.map((s) => {
            const pts = sorted(s);
            const start = pts.find((p) => p.year === parseInt(s.cagrPeriod, 10)) ?? pts[0];
            const end = pts[pts.length - 1];
            return (
              <div key={s.id} className={`bm-card bm-card-chart${s.kind === "niche" ? " bm-niche" : ""}`} style={{ "--bm-c": s.color } as React.CSSProperties}>
                <span className="bm-scope">{s.scope}</span>
                <div className="bm-cagr"><b>{s.cagr.toFixed(1)}%</b> CAGR <span>{s.cagrPeriod}</span></div>
                <div className="bm-chart-in">
                  <TrendBars data={trajectoryTo(s, 2026, 2030)} color={s.color} line={s.color} height={250} />
                </div>
                <a className="bm-link" href={s.url} target="_blank" rel="noreferrer">{s.site} · {s.published}</a>
              </div>
            );
          })}
        </div>

        <div className="card bm-blend">
          <div className="bm-outlook-head">
            <h3 className="bm-blend-title">AI consulting market in Saudi Arabia, 2026–2030</h3>
          </div>
          <div className="bm-sug">
            <div className="bm-sug-stats">
              <div className="bm-sug-stat">
                <span>Share of the AI market</span>
                <b>{shareOf(2027)}% → {shareOf(2030)}%</b>
                <small>of Saudi AI spend goes to consulting, 2027 to 2030</small>
              </div>
              <div className="bm-sug-stat">
                <span>Market size by 2030</span>
                <b>{approxSar(sugLast.usdM)}</b>
                <small>from {approxSar(sugFirst.usdM)} in 2026</small>
              </div>
            </div>
            <SuggestedBars data={suggested} />
          </div>
          <p className="note">Consulting share by year (our assumption, set in Settings): {[2026, 2027, 2028, 2029, 2030].map((y) => `${y} ${shareOf(y)}%`).join(" · ")}. Applied to {tamMarkets.length > 1 ? "the average of " : ""}{tamMarkets.join(" and ")}{tamMarkets.length > 1 ? " markets" : " market"}.</p>
        </div>
      </section>

      <section id="sizing" className="cco-section">
        <h2 className="cco-h2"><span>03</span>Market sizing: TAM, SAM and SOM</h2>

        <div className="sx-card sx-flow sx-light">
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
                <div className="sx-link">
                  <span className="sx-link-k">{ringLinks[i].title}</span>
                  {ringLinks[i].chips.map((c) => <span key={c} className="sx-link-chip">{c}</span>)}
                  <p>{ringLinks[i].text}</p>
                  <span className="sx-link-arrow">→</span>
                </div>
              )}
            </div>
          ))}
          <div className="sx-logic">
            <div><b style={{ color: "#6A85FF" }}>TAM</b><span>{shareOf(2027)}% of the Saudi AI market goes to consulting in 2027, {shareOf(2030)}% in 2030.</span></div>
            <div><b style={{ color: "#8A72FB" }}>SAM</b><span>{Math.round(samShare * 100)}% of TAM: ~353 reachable large entities, backed by {EXISTING_CLIENTS} existing clients.</span></div>
            <div><b style={{ color: "#C4B5FD" }}>SOM</b><span>Engagements × average SAR {Math.round(avgDealK)}K from our service prices.</span></div>
          </div>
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
    </div>
  );
}
