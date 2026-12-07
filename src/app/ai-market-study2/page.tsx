import { benchmarkSources, gvrSegments, trajectory, impliedCagr, sarFromUsdM, usdText, SAR_PER_USD } from "@/lib/ai-market-study2";
import { SizeBySource, Trajectories, GrowthCompare } from "@/components/study2-charts";

export const metadata = { title: "AI Consultation Market Study 2" };

const sections = [{ id: "benchmarks", label: "KSA AI market benchmarks" }];

export default function AiMarketStudy2() {
  const markets = benchmarkSources.filter((s) => s.kind === "market");
  const gov = benchmarkSources.find((s) => s.kind === "niche")!;
  const at = (s: (typeof benchmarkSources)[number], y: number) => s.points.find((p) => p.year === y)?.usdM;
  const sorted2026 = [...markets].sort((a, b) => (at(a, 2026) ?? 0) - (at(b, 2026) ?? 0));
  const low = sorted2026[0], mid = sorted2026[1], high = sorted2026[2];
  const latest = (s: (typeof benchmarkSources)[number]) => [...s.points].sort((a, b) => b.year - a.year)[0];
  const govFirst = gov.points[0], govLast = latest(gov);
  const mnm = benchmarkSources.find((s) => s.id === "mnm")!;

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
        <p className="cco-lead">Four published reports size the Saudi AI market. Three cover the whole AI market, but each draws the boundary differently, so their 2026 values range from <b>{sarFromUsdM(at(low, 2026)!)}</b> to <b>{sarFromUsdM(at(high, 2026)!)}</b>. The fourth isolates <b>AI governance</b>, the niche closest to an advisory offer. All values in SAR (1 USD = {SAR_PER_USD} SAR), with the published USD figure underneath.</p>

        <div className="bm-sources">
          {benchmarkSources.map((s) => {
            const now = at(s, 2026) ?? s.points[0].usdM;
            const nowYear = at(s, 2026) != null ? 2026 : s.points[0].year;
            const end = latest(s);
            return (
              <div key={s.id} className={`bm-card${s.kind === "niche" ? " bm-niche" : ""}`} style={{ "--bm-c": s.color } as React.CSSProperties}>
                <div className="bm-card-head">
                  <span className="bm-pub">{s.publisher}</span>
                  <span className="bm-scope">{s.scope}</span>
                </div>
                <div className="bm-pair">
                  <div><span className="bm-y">{nowYear}</span><b>{sarFromUsdM(now)}</b><small>{usdText(now)}</small></div>
                  <span className="bm-arrow">→</span>
                  <div><span className="bm-y">{end.year}</span><b>{sarFromUsdM(end.usdM)}</b><small>{usdText(end.usdM)}</small></div>
                </div>
                <div className="bm-cagr"><b>{s.cagr.toFixed(1)}%</b> CAGR <span>{s.cagrPeriod}</span></div>
                <p className="bm-note">{s.scopeNote}</p>
                <a className="bm-link" href={s.url} target="_blank" rel="noreferrer">{s.site} · {s.published}</a>
              </div>
            );
          })}
        </div>

        <div className="bm-grid">
          <div className="card">
            <h3 className="card-title">Market size in 2026 by source</h3>
            <p className="card-sub">Same year, three scopes: the gap is the definition, not disagreement on growth</p>
            <SizeBySource data={markets.map((s) => ({ name: s.publisher, scope: s.scope, usdM: at(s, 2026)!, color: s.color }))} />
            <div className="bm-range">
              <span>Narrow</span><div className="bm-range-bar" /><span>Broad</span>
            </div>
            <p className="note">{mid.publisher} sits in the middle and is the recommended benchmark for sizing.</p>
          </div>
          <div className="card">
            <h3 className="card-title">Projected growth to 2034</h3>
            <p className="card-sub">SAR billions, log scale · large dots are published values, small dots are estimates between them</p>
            <Trajectories from={2025} to={2034} series={markets.map((s) => ({ key: s.id, name: s.publisher, color: s.color, points: trajectory(s, 2025, 2034) }))} />
          </div>
        </div>

        <div className="bm-grid bm-grid-3">
          <div className="card">
            <h3 className="card-title">Annual growth rate (CAGR) by source</h3>
            <p className="card-sub">As stated by each publisher</p>
            <GrowthCompare data={benchmarkSources.map((s) => ({ name: s.kind === "niche" ? "AI governance" : s.id === "mnm" ? "M&M" : s.id === "gvr" ? "Grand View" : "IMARC", stated: s.cagr, implied: impliedCagr(s), color: s.color }))} />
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
            <p className="note">Fastest-growing of the four benchmarks. Small in value today, but it is the part of the market that buys governance frameworks, policies and compliance advice.</p>
          </div>
          <div className="card">
            <h3 className="card-title">Where the money goes (2025)</h3>
            <p className="card-sub">Leading segment per dimension · Grand View Research</p>
            <div className="bm-seg">
              {gvrSegments.map((g) => (
                <div key={g.dimension} className="bm-seg-row">
                  <div className="bm-seg-top"><span>{g.dimension}: <b>{g.leader}</b></span><b>{g.share}%</b></div>
                  <div className="bm-seg-track"><div style={{ width: `${(g.share / 40) * 100}%` }} /></div>
                  <small>{g.note}</small>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bm-insights">
          <h3>What the benchmarks tell us</h3>
          <div className="bm-insight-grid">
            <div><b>1. The market is large under any definition.</b><p>Even the narrowest view puts Saudi AI at {sarFromUsdM(at(low, 2026)!)} in 2026; the broadest at {sarFromUsdM(at(high, 2026)!)}.</p></div>
            <div><b>2. Every source expects fast growth.</b><p>Stated growth runs from {low.cagr.toFixed(0)}% to {high.cagr.toFixed(0)}% a year for the whole market, and {gov.cagr}% for AI governance.</p></div>
            <div><b>3. Services lead spending.</b><p>Services are the largest component (36.9%) and the fastest-growing one, which is where consulting sits.</p></div>
            <div><b>4. Use the mid-range benchmark.</b><p>{mid.publisher} ({sarFromUsdM(at(mid, 2026)!)} in 2026) avoids both the narrow software-only view and the hardware-heavy broad view.</p></div>
          </div>
        </div>

        <div className="card table-wrap" style={{ marginTop: 16 }}>
          <table>
            <thead><tr><th>Source</th><th>Scope</th><th className="n">2026</th><th className="n">Forecast</th><th className="n">Stated CAGR</th><th className="n">Implied CAGR</th><th>Published</th></tr></thead>
            <tbody>
              {benchmarkSources.map((s) => {
                const end = latest(s);
                const imp = impliedCagr(s);
                const off = Math.abs(imp - s.cagr) > 2;
                return (
                  <tr key={s.id}>
                    <td><b>{s.publisher}</b><br /><small className="muted">{s.report}</small></td>
                    <td>{s.scope}</td>
                    <td className="n">{at(s, 2026) != null ? sarFromUsdM(at(s, 2026)!) : `— (2024: ${sarFromUsdM(s.points[0].usdM)})`}</td>
                    <td className="n">{sarFromUsdM(end.usdM)} <small className="muted">({end.year})</small></td>
                    <td className="n">{s.cagr.toFixed(1)}% <small className="muted">{s.cagrPeriod}</small></td>
                    <td className={`n${off ? " bm-flag" : ""}`}>{imp.toFixed(1)}%{off ? " ⚠" : ""}</td>
                    <td><a href={s.url} target="_blank" rel="noreferrer">{s.published}</a></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="note">Implied CAGR is calculated from each source&apos;s own published start and end values. ⚠ {mnm.publisher} states {mnm.cagr}% but its published values ({sarFromUsdM(at(mnm, 2026)!)} → {sarFromUsdM(latest(mnm).usdM)}) imply about {impliedCagr(mnm).toFixed(0)}% a year; the page is inconsistent, so treat its 2031 figure with care.</p>
        </div>
      </section>
    </div>
  );
}
