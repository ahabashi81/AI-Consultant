import { benchmarkSources, trajectory, usdText, type BenchmarkSource } from "@/lib/ai-market-study2";
import { YearBars, StartEndBars, GrowthOutlook } from "@/components/study2-charts";

export const metadata = { title: "AI Consultation Market Study 2" };

const sections = [{ id: "benchmarks", label: "KSA AI market benchmarks" }];

const sorted = (s: BenchmarkSource) => [...s.points].sort((a, b) => a.year - b.year);

export default function AiMarketStudy2() {
  const maxCagr = Math.max(...benchmarkSources.map((s) => s.cagr));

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
        <p className="cco-lead">Three published market reports: the core AI software &amp; services market, the enterprise AI market, and the AI governance market. Values in US dollars as published (M = million, B = billion).</p>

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
                  {s.id === "imarc"
                    ? <YearBars data={trajectory(s, 2025, 2034)} color="#2F6FAE" height={220} compact />
                    : <StartEndBars start={start} end={end} height={220} />}
                </div>
                <a className="bm-link" href={s.url} target="_blank" rel="noreferrer">{s.site} · {s.published}</a>
              </div>
            );
          })}
        </div>

        <div className="card bm-outlook">
          <div className="bm-outlook-head">
            <h3 className="card-title">Growth outlook by market</h3>
            <p className="card-sub">Market size in US dollars (M = million, B = billion), log scale · large dots are published values, small dots are estimates between them</p>
          </div>
          <div className="bm-outlook-body">
            <div className="bm-outlook-chart">
              <GrowthOutlook from={2024} to={2034} series={benchmarkSources.map((s) => ({ key: s.id, name: s.scope, color: s.color, points: trajectory(s, 2024, 2034) }))} />
            </div>
            <div className="bm-outlook-side">
              <span className="bm-outlook-k">Annual growth rate (CAGR)</span>
              {benchmarkSources.map((s) => {
                const pts = sorted(s);
                const start = pts.find((p) => p.year === parseInt(s.cagrPeriod, 10)) ?? pts[0];
                const end = pts[pts.length - 1];
                return (
                  <div key={s.id} className="bm-outlook-row" style={{ "--bm-c": s.color } as React.CSSProperties}>
                    <div className="bm-outlook-name"><i />{s.scope}</div>
                    <div className="bm-outlook-val"><b>{s.cagr.toFixed(1)}%</b><span>{s.cagrPeriod}</span></div>
                    <div className="bm-outlook-track"><div style={{ width: `${(s.cagr / maxCagr) * 100}%` }} /></div>
                    <div className="bm-outlook-range">{usdText(start.usdM)} ({start.year}) → {usdText(end.usdM)} ({end.year})</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
