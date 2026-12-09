import { benchmarkSources, trajectory, usdText, sarText, sizingBase, sizingTiers, targetEntities, packages, serviceSources, type BenchmarkSource } from "@/lib/ai-market-study2";
import { YearBars, StartEndBars, GrowthOutlook, SectorDonut } from "@/components/study2-charts";

export const metadata = { title: "AI Consultation Market Study 2" };

const sections = [{ id: "benchmarks", label: "KSA AI market benchmarks" }, { id: "sizing", label: "Market sizing: TAM, SAM, SOM" }, { id: "offerings", label: "Service offerings & pricing" }];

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
        <p className="cco-lead">Three published market reports: the core AI software &amp; services market, the enterprise AI market, and the AI governance market. Values in Saudi riyals (SAR), with the published US dollar values below (1 USD = 3.75 SAR; M = million, B = billion).</p>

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
            <p className="card-sub">Market size in SAR (M = million, B = billion), log scale · large dots are published values, small dots are estimates between them</p>
          </div>
          <div className="bm-outlook-body">
            <div className="bm-outlook-chart">
              <GrowthOutlook from={2024} to={2034} series={benchmarkSources.map((s) => ({ key: s.id, name: s.scope, color: s.color, points: trajectory(s, 2024, 2034), labelBelow: s.id === "imarc" }))} />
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
                    <div className="bm-outlook-range"><b>{sarText(start.usdM)}</b> ({start.year}) → <b>{sarText(end.usdM)}</b> ({end.year})<small>{usdText(start.usdM)} → {usdText(end.usdM)}</small></div>
                  </div>
                );
              })}
            </div>
          </div>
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
        <h2 className="cco-h2"><span>03</span>What we sell and at what price</h2>
        <p className="cco-lead">Four core advisory services. Prices in Saudi riyals (SAR), with US dollars below; all prices are indicative estimates.</p>

        <div className="pk-grid">
          {packages.map((p, i) => (
            <div key={p.name} className="pk-card" style={{ "--c": p.color } as React.CSSProperties}>
              <div className="pk-head">
                <span className="pk-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="pk-dur">{p.duration}</span>
              </div>
              <h3>{p.name}</h3>
              <div className="pk-price"><b>{p.sar}</b><small>{p.usd}</small></div>
              <div className="pk-target"><span>Target</span><b>{p.target}</b></div>
            </div>
          ))}
        </div>

        <div className="card pk-compare">
          <h3 className="card-title">Price range by service</h3>
          <p className="card-sub">Indicative SAR range per engagement, on one scale</p>
          <div className="pk-rows">
            {packages.map((p) => (
              <div key={p.name} className="pk-row" style={{ "--c": p.color } as React.CSSProperties}>
                <span className="pk-row-name">{p.name}<small>{p.duration}</small></span>
                <div className="pk-track">
                  <div className="pk-range" style={{ left: `${(p.sarLowK / 1000) * 100}%`, width: `${((p.sarHighK - p.sarLowK) / 1000) * 100}%` }} />
                </div>
                <span className="pk-row-val"><b>{p.sar}</b><small>{p.usd}</small></span>
              </div>
            ))}
            <div className="pk-scale"><span /><div><i>SAR 0</i><i>250K</i><i>500K</i><i>750K</i><i>1M</i></div><span /></div>
          </div>
        </div>

        <div className="pk-sources">
          <b>Sources</b>
          <div className="pk-src-grid">
            {serviceSources.map((g) => (
              <div key={g.service} style={{ "--c": g.color } as React.CSSProperties}>
                <h4>{g.service}</h4>
                <ul>
                  {g.links.map((r) => <li key={r.url}><a href={r.url} target="_blank" rel="noreferrer">{r.label}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
