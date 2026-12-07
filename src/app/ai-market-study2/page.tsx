import { benchmarkSources, trajectory, impliedCagr, sarFromUsdM, usdText, SAR_PER_USD, type BenchmarkSource } from "@/lib/ai-market-study2";
import { YearBars, StartEndBars, SizeBySource, Trajectories, GrowthCompare } from "@/components/study2-charts";

export const metadata = { title: "AI Consultation Market Study 2" };

const sections = [{ id: "benchmarks", label: "KSA AI market benchmarks" }];

const sorted = (s: BenchmarkSource) => [...s.points].sort((a, b) => a.year - b.year);

function Snapshot({ s, title }: { s: BenchmarkSource; title: string }) {
  const pts = sorted(s);
  const start = pts.find((p) => p.year === parseInt(s.cagrPeriod, 10)) ?? pts[0];
  const end = pts[pts.length - 1];
  return (
    <div className="snap snap-mini">
      <div className="snap-title">{title}</div>
      <div className="snap-chart snap-chart-mini">
        <div className="snap-cagr"><span>CAGR {s.cagrPeriod}</span><b>{s.cagr}%</b></div>
        <span className="snap-unit">USD MILLION</span>
        <StartEndBars start={start} end={end} height={220} />
      </div>
      <a className="bm-link" href={s.url} target="_blank" rel="noreferrer">Source: {s.site} · {s.published}</a>
    </div>
  );
}

export default function AiMarketStudy2() {
  const imarc = benchmarkSources.find((s) => s.id === "imarc")!;
  const mnm = benchmarkSources.find((s) => s.id === "mnm")!;
  const gov = benchmarkSources.find((s) => s.id === "gov")!;
  const at = (x: BenchmarkSource, y: number) => x.points.find((p) => p.year === y)?.usdM;
  const govPts = sorted(gov);
  const govFirst = govPts[0], govLast = govPts[govPts.length - 1];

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
        <p className="cco-lead">Three published market reports: the core AI software &amp; services market, the enterprise AI market, and the AI governance niche. Values in SAR (1 USD = {SAR_PER_USD} SAR), with the published USD figure underneath.</p>

        <div className="bm-sources bm-sources-3">
          {benchmarkSources.map((s) => {
            const pts = sorted(s);
            const start = pts.find((p) => p.year === parseInt(s.cagrPeriod, 10)) ?? pts[0];
            const end = pts[pts.length - 1];
            return (
              <div key={s.id} className={`bm-card${s.kind === "niche" ? " bm-niche" : ""}`} style={{ "--bm-c": s.color } as React.CSSProperties}>
                <span className="bm-scope">{s.scope}</span>
                <div className="bm-pair">
                  <div><span className="bm-y">{start.year}</span><b>{sarFromUsdM(start.usdM)}</b><small>{usdText(start.usdM)}</small></div>
                  <span className="bm-arrow">→</span>
                  <div><span className="bm-y">{end.year}</span><b>{sarFromUsdM(end.usdM)}</b><small>{usdText(end.usdM)}</small></div>
                </div>
                <div className="bm-cagr"><b>{s.cagr.toFixed(1)}%</b> CAGR <span>{s.cagrPeriod}</span></div>
                <a className="bm-link" href={s.url} target="_blank" rel="noreferrer">{s.site} · {s.published}</a>
              </div>
            );
          })}
        </div>

        <div className="bm-grid">
          <div className="card">
            <h3 className="card-title">Market size in 2026 by source</h3>
            <p className="card-sub">Same year, two scopes: the gap is the definition of the market</p>
            <SizeBySource data={[imarc, mnm].map((s) => ({ name: s.publisher, scope: s.scope, usdM: at(s, 2026)!, color: s.color }))} />
          </div>
          <div className="card">
            <h3 className="card-title">Projected growth to 2034</h3>
            <p className="card-sub">SAR billions, log scale · large dots are published values, small dots are estimates between them</p>
            <Trajectories from={2025} to={2034} series={[imarc, mnm].map((s) => ({ key: s.id, name: s.publisher, color: s.color, points: trajectory(s, 2025, 2034) }))} />
          </div>
        </div>

        <div className="bm-grid bm-grid-2">
          <div className="card">
            <h3 className="card-title">Annual growth rate (CAGR) by source</h3>
            <p className="card-sub">As stated by each publisher</p>
            <GrowthCompare data={benchmarkSources.map((s) => ({ name: s.kind === "niche" ? "AI governance" : s.id === "mnm" ? "Enterprise AI" : "Core AI", stated: s.cagr, implied: impliedCagr(s), color: s.color }))} />
          </div>
          <div className="card bm-gov">
            <h3 className="card-title">AI governance: the advisory niche</h3>
            <p className="card-sub">{gov.publisher} · {gov.published}</p>
            <div className="bm-gov-bars">
              {[govFirst, govLast].map((p) => (
                <div key={p.year} className="bm-gov-col">
                  <b>{sarFromUsdM(p.usdM)}</b>
                  <div className="bm-gov-bar" style={{ height: `${(p.usdM / govLast.usdM) * 140}px` }} />
                  <span>{p.year}</span>
                </div>
              ))}
              <div className="bm-gov-mult"><b>×{(govLast.usdM / govFirst.usdM).toFixed(1)}</b><span>in 5 years</span><span className="bm-gov-cagr">{gov.cagr}% CAGR</span></div>
            </div>
            <p className="note">Fastest-growing of the three benchmarks. Small in value today, but it is the part of the market that buys governance frameworks, policies and compliance advice.</p>
          </div>
        </div>

        <div className="bm-mini-row">
          <div className="snap snap-mini">
            <div className="snap-title">Saudi Arabia AI Market Forecast, 2025–2034</div>
            <div className="snap-chart snap-chart-mini">
              <div className="snap-cagr"><span>CAGR {imarc.cagrPeriod}</span><b>{imarc.cagr.toFixed(1)}%</b></div>
              <span className="snap-unit">USD MILLION</span>
              <YearBars data={trajectory(imarc, 2025, 2034)} color="#2F6FAE" height={220} compact />
            </div>
            <a className="bm-link" href={imarc.url} target="_blank" rel="noreferrer">Source: {imarc.site} · {imarc.published}</a>
          </div>
          <Snapshot s={gov} title="Saudi Arabia AI Governance Market (2024–2029)" />
          <Snapshot s={mnm} title="Saudi Arabia AI Market (2026–2031)" />
        </div>
      </section>
    </div>
  );
}
