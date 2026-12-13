import { benchmarkSources, trajectory, trajectoryTo, CONSULTING_SHARE, consultingSuggested, usdText, sarText, targetEntities, packages, pricingBenchmarks, pricingSources, team, sarK, usdK, annualCost, ON_DEMAND_UTILIZATION, type BenchmarkSource } from "@/lib/ai-market-study2";
import { TrendBars, GrowthOutlook, SuggestedBars, SectorDonut, TeamCostBars } from "@/components/study2-charts";

export const metadata = { title: "AI Consultation Market Study 2" };

const sections = [{ id: "benchmarks", label: "KSA AI market benchmarks" }, { id: "sizing", label: "Market sizing: TAM, SAM, SOM" }, { id: "entities", label: "Target entities by sector" }, { id: "offerings", label: "AI consulting offerings" }, { id: "team", label: "Team & operating costs" }];

const sorted = (s: BenchmarkSource) => [...s.points].sort((a, b) => a.year - b.year);

export default function AiMarketStudy2() {
  const suggested = consultingSuggested(2026, 2030);
  const sugFirst = suggested[0], sugLast = suggested[suggested.length - 1];
  const approxSar = (usdM: number) => `≈ SAR ${((usdM * 3.75) / 1000).toFixed(1)}B`;
  // Market sizing (2027 and 2030) from the AI consulting market in section 1.
  const EXISTING_CLIENTS = 210;
  const SAM_27_SAR_M = 500; // SAR millions, set by Nabeh
  const SOM_27_SAR_M = 3.5; // SAR millions, set by Nabeh
  const SOM_30_DEALS = 57; // engagements in 2030, set by Nabeh
  const [c27, c30] = [consultingSuggested(2027, 2027)[0].usdM, consultingSuggested(2030, 2030)[0].usdM];
  const tam27 = c27 * 3.75, tam30 = c30 * 3.75; // SAR millions
  const samShare = SAM_27_SAR_M / tam27;
  const sam30 = tam30 * samShare;
  const avgDealK = packages.reduce((a, p) => a + (p.sarLowK + p.sarHighK) / 2, 0) / packages.length;
  const deals27 = Math.round((SOM_27_SAR_M * 1000) / avgDealK);
  const som30 = (SOM_30_DEALS * avgDealK) / 1000;
  const sarM = (m: number) => (m >= 1000 ? `≈ SAR ${(m / 1000).toFixed(2)}B` : `≈ SAR ${m >= 100 ? m.toFixed(0) : m.toFixed(1)}M`);
  const usdM = (m: number) => { const u = m / 3.75; return u >= 1000 ? `≈ $${(u / 1000).toFixed(2)}B` : `≈ $${u >= 100 ? u.toFixed(0) : u.toFixed(1)}M`; };
  const pct = (a: number, b: number) => `${((a / b) * 100).toFixed(1)}%`;
  const tiers = [
    { tier: "TAM", name: "Total AI consulting market in Saudi Arabia", color: "#382E68",
      v27: [sarM(tam27), usdM(tam27)], v30: [sarM(tam30), usdM(tam30)],
      basis: `The AI consulting market from section 1: about ${CONSULTING_SHARE}% of the Saudi AI market in each year.` },
    { tier: "SAM", name: "Serviceable market: our target segment", color: "#5B4BC4",
      v27: [sarM(SAM_27_SAR_M), usdM(SAM_27_SAR_M)], v30: [sarM(sam30), usdM(sam30)],
      basis: `About ${Math.round(samShare * 100)}% of TAM: the ~353 large entities Nabeh can reach, strengthened by its ${EXISTING_CLIENTS} existing clients who already know and trust Nabeh. Same share kept for 2030.` },
    { tier: "SOM", name: "Realistic target for Nabeh", color: "#8A72FB",
      v27: [sarM(SOM_27_SAR_M), usdM(SOM_27_SAR_M)], v30: [sarM(som30), usdM(som30)],
      basis: `2027: ~${deals27} engagements at an average SAR ${Math.round(avgDealK)}K (${pct(SOM_27_SAR_M, SAM_27_SAR_M)} of SAM), mostly from the ${EXISTING_CLIENTS} existing clients. 2030: ~${SOM_30_DEALS} engagements (${pct(som30, sam30)} of SAM) from repeat work and new entities.` },
  ];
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

        <div className="card sz-funnel-card sz-solo">
          <div className="sz-row sz-head-row">
            <div className="sz-year-heads"><span>2027</span><span>2030</span></div>
            <div />
          </div>
          <div className="sz-funnel">
            {tiers.map((t, i) => (
              <div key={t.tier} className="sz-row" style={{ "--c": t.color, "--w": `${100 - i * 12}%` } as React.CSSProperties}>
                <div className="sz-band-wrap">
                  <div className="sz-band">
                    <span className="sz-tag">{t.tier}</span>
                    <div className="sz-years">
                      <div><b>{t.v27[0]}</b><small>{t.v27[1]}</small></div>
                      <div><b>{t.v30[0]}</b><small>{t.v30[1]}</small></div>
                    </div>
                  </div>
                </div>
                <div className="sz-text">
                  <h4>{t.name}</h4>
                  <span className="sz-basis">{t.basis}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="entities" className="cco-section">
        <h2 className="cco-h2"><span>03</span>Target entities by sector</h2>
        <div className="card sz-entities">
          <SectorDonut data={targetEntities} />
        </div>
      </section>

      <section id="offerings" className="cco-section">
        <h2 className="cco-h2"><span>04</span>AI consulting offerings</h2>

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
        <h2 className="cco-h2"><span>05</span>Team &amp; initial operating costs</h2>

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
