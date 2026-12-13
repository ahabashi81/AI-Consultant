import { benchmarkSources, trajectory, trajectoryTo, CONSULTING_SHARE, consultingSuggested, usdText, sarText, sizingBase, sizingTiers, targetEntities, packages, pricingBenchmarks, pricingSources, team, sarK, usdK, annualCost, ON_DEMAND_UTILIZATION, type BenchmarkSource } from "@/lib/ai-market-study2";
import { TrendBars, GrowthOutlook, SuggestedBars, SectorDonut, TeamCostBars } from "@/components/study2-charts";

export const metadata = { title: "AI Consultation Market Study 2" };

const sections = [{ id: "benchmarks", label: "KSA AI market benchmarks" }, { id: "sizing", label: "Market sizing: TAM, SAM, SOM" }, { id: "offerings", label: "AI consulting offerings" }, { id: "team", label: "Team & operating costs" }];

const sorted = (s: BenchmarkSource) => [...s.points].sort((a, b) => a.year - b.year);

export default function AiMarketStudy2() {
  const suggested = consultingSuggested(2026, 2030);
  const sugFirst = suggested[0], sugLast = suggested[suggested.length - 1];
  const approxSar = (usdM: number) => `≈ SAR ${((usdM * 3.75) / 1000).toFixed(1)}B`;
  const coreMonthly = team.filter((t) => t.kind === "core").reduce((a, t) => a + t.monthlySar, 0);
  const onDemand = team.filter((t) => t.kind === "ondemand");
  const onDemandEach = onDemand[0]?.monthlySar ?? 0;
  const onDemandAll = onDemand.reduce((a, t) => a + t.monthlySar, 0);
  const onDemandYear = onDemand.reduce((a, t) => a + annualCost(t), 0);
  const utilPct = Math.round(ON_DEMAND_UTILIZATION * 100);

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

      <section id="benchmarks" className="cco-section">
        <h2 className="cco-h2"><span>01</span>KSA AI market benchmarks</h2>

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

        <div className="card bm-outlook">
          <div className="bm-outlook-head">
            <h3 className="card-title">Growth by market</h3>
          </div>
          <GrowthOutlook from={2026} to={2030} series={benchmarkSources.map((s) => ({ key: s.id, name: s.scope, color: s.color, points: trajectoryTo(s, 2026, 2030), labelBelow: s.id === "imarc" }))} />
          <div className="bm-outlook-legend">
            {benchmarkSources.map((s) => <span key={s.id} style={{ "--bm-c": s.color } as React.CSSProperties}><i />{s.scope}</span>)}
          </div>
        </div>

        <div className="card bm-blend">
          <div className="bm-outlook-head">
            <h3 className="bm-blend-title">AI consulting market in Saudi Arabia, 2026–2030</h3>
          </div>
          <div className="bm-sug">
            <div className="bm-sug-stats">
              <div className="bm-sug-stat">
                <span>Share of the AI market</span>
                <b>≈ {CONSULTING_SHARE}%</b>
                <small>of Saudi AI spend goes to consulting and advisory</small>
              </div>
              <div className="bm-sug-stat">
                <span>Market size by 2030</span>
                <b>{approxSar(sugLast.usdM)}</b>
                <small>from {approxSar(sugFirst.usdM)} in 2026</small>
              </div>
            </div>
            <SuggestedBars data={suggested} />
          </div>
          <p className="note">The {CONSULTING_SHARE}% is our assumption, not a published figure: services are about 24% of AI spend (IDC), and advisory is roughly a quarter to a third of services.</p>
        </div>
      </section>

      <section id="sizing" className="cco-section">
        <h2 className="cco-h2"><span>02</span>Market sizing: TAM, SAM and SOM</h2>
        <p className="cco-lead">From the whole Saudi AI consulting market down to what Nabeh can realistically win in its first year. All values in Saudi riyals (SAR), with US dollars below (1 USD = 3.75 SAR).</p>

        <div className="sz-grid">
          <div className="card sz-funnel-card">
            <div className="sz-base">
              <span>Starting point</span>
              <b>SAR {sizingBase.sarB.toFixed(2)}B</b>
              <small>${sizingBase.usdB.toFixed(2)}B · {sizingBase.label}</small>
            </div>
            <div className="sz-funnel">
              {sizingTiers.map((t, i) => (
                <div key={t.tier} className="sz-row" style={{ "--c": t.color, "--w": `${100 - i * 12}%` } as React.CSSProperties}>
                  <div className="sz-band-wrap">
                    <div className="sz-band">
                      <span className="sz-tag">{t.tier}</span>
                      <b>{t.sar}</b>
                      <small>{t.usd}</small>
                    </div>
                  </div>
                  <div className="sz-text">
                    <h4>{t.name}</h4>
                    <p>{t.definition}</p>
                    <span className="sz-basis">{t.basis}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="card-title">Target entities by sector</h3>
            <p className="card-sub">All 705 large entities in Saudi Arabia · the serviceable market (SAM) targets half of them (~353)</p>
            <SectorDonut data={targetEntities} />
          </div>
        </div>
      </section>

      <section id="offerings" className="cco-section">
        <h2 className="cco-h2"><span>03</span>AI consulting offerings</h2>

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
        <h2 className="cco-h2"><span>04</span>Team &amp; initial operating costs</h2>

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
    </div>
  );
}
