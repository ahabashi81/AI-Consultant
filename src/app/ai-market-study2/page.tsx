import { benchmarkSources, trajectory, sarFromUsdM, usdText, SAR_PER_USD, type BenchmarkSource } from "@/lib/ai-market-study2";
import { YearBars, StartEndBars } from "@/components/study2-charts";

export const metadata = { title: "AI Consultation Market Study 2" };

const sections = [{ id: "benchmarks", label: "KSA AI market benchmarks" }];

const sorted = (s: BenchmarkSource) => [...s.points].sort((a, b) => a.year - b.year);
const usdMn = (v: number) => `USD ${v.toLocaleString("en-US", { maximumFractionDigits: 2 })} MN`;

function Snapshot({ s, title }: { s: BenchmarkSource; title: string }) {
  const pts = sorted(s);
  const start = pts.find((p) => p.year === parseInt(s.cagrPeriod, 10)) ?? pts[0];
  const end = pts[pts.length - 1];
  return (
    <div className="snap">
      <div className="snap-title">{title}</div>
      <div className="snap-body">
        <div className="snap-chart">
          <div className="snap-cagr"><span>CAGR of</span><span>{s.cagrPeriod}</span><b>{s.cagr}%</b></div>
          <div className="snap-bars">
            <span className="snap-unit">USD MILLION</span>
            <StartEndBars start={start} end={end} />
          </div>
        </div>
        <div className="snap-table">
          <div className="snap-table-head">MARKET SNAPSHOT</div>
          <table>
            <tbody>
              <tr><td>Market Size in {start.year}</td><td>{usdMn(start.usdM)}<small>{sarFromUsdM(start.usdM)}</small></td></tr>
              <tr><td>Market Forecast in {end.year}</td><td>{usdMn(end.usdM)}<small>{sarFromUsdM(end.usdM)}</small></td></tr>
              <tr><td>CAGR</td><td>{s.cagr}%</td></tr>
              <tr><td>Forecast Period</td><td>{s.cagrPeriod}</td></tr>
              <tr><td>Units Considered</td><td>Value (USD MN)</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <a className="bm-link" href={s.url} target="_blank" rel="noreferrer">Source: {s.site} · {s.published}</a>
    </div>
  );
}

export default function AiMarketStudy2() {
  const imarc = benchmarkSources.find((s) => s.id === "imarc")!;
  const mnm = benchmarkSources.find((s) => s.id === "mnm")!;
  const gov = benchmarkSources.find((s) => s.id === "gov")!;
  const imarcPts = sorted(imarc);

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

        <div className="card bm-chart-card">
          <h3 className="bm-chart-title">Saudi Arabia Artificial Intelligence Market Forecast</h3>
          <p className="card-sub">Size, 2025–2034 (USD Million) · {sarFromUsdM(imarcPts[0].usdM)} in {imarcPts[0].year} to {sarFromUsdM(imarcPts[imarcPts.length - 1].usdM)} in {imarcPts[imarcPts.length - 1].year} · {imarc.cagr}% CAGR {imarc.cagrPeriod}</p>
          <YearBars data={trajectory(imarc, 2025, 2034)} color="#2F6FAE" />
          <div className="bm-chart-foot">
            <span>Published: 2025, 2026 and 2034. Years in between follow the published growth rate. The report also splits the market into narrow/weak and general/strong AI but does not publish the split as numbers.</span>
            <a className="bm-link" href={imarc.url} target="_blank" rel="noreferrer">Source: {imarc.site} · {imarc.published}</a>
          </div>
        </div>

        <Snapshot s={gov} title="SAUDI ARABIA Artificial Intelligence (AI) Governance Market (2024-2029): Size and Share" />
        <Snapshot s={mnm} title="Saudi Arabia Artificial Intelligence (AI) Market (2026-2031): Size and Share" />
      </section>
    </div>
  );
}
