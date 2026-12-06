import {
  ccoSources, ccoSections, heroKpis, methodSteps, scorecard, pillars, benchmarks, tiers, trajectory, funnel,
  samEntities, readiness, competitors, packages, swot, phases, coreTeam, onDemand, nonHeadcount, costSummary, type SourceId,
} from "@/lib/cco-study";
import { TrajectoryChart, FunnelChart, EntitiesDonut, ReadinessChart, CostChart } from "@/components/cco-charts";

const sarN = (v: number) => "SAR " + v.toLocaleString("en-US");
const coreMonthly = coreTeam.reduce((a, r) => a + r.monthly, 0);

export const metadata = { title: "AI Consulting Unit: Market Study (CCO)" };

function Src({ ids }: { ids: SourceId[] }) {
  if (!ids.length) return null;
  return (
    <span className="cco-srcs">
      {ids.map((id) => {
        const s = ccoSources.find((x) => x.id === id)!;
        return <a key={id} className="cco-src" href={`#ref-${s.n}`} title={`${s.name}: ${s.title}`}>[{s.n}] {s.name.replace(/ \(.*\)$/, "")}</a>;
      })}
    </span>
  );
}

function Section({ id, n, title, children }: { id: string; n: number; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="cco-section">
      <h2 className="cco-h2"><span>{String(n).padStart(2, "0")}</span>{title}</h2>
      {children}
    </section>
  );
}

const ratingTone = (r: string) => (r === "Very High" ? "cco-rate-vh" : r === "High" ? "cco-rate-h" : "cco-rate-f");

export default function CcoStudy() {
  return (
    <div className="cco">
      <header className="cco-hero" id="overview">
        <span className="cco-eyebrow">Market study · 2026 · For the Chief Commercial Officer</span>
        <h1>Saudi Arabia AI Consulting Unit: Market Opportunity &amp; Go/No-Go Study (2026)</h1>
        <p>A data-backed commercial assessment to guide executive decision-making on launching a specialized AI Strategy, Governance, and Agentic Architecture Consulting Unit in KSA.</p>
      </header>

      <nav className="cco-nav" aria-label="Study sections">
        {ccoSections.map((s, i) => <a key={s.id} href={`#${s.id}`}><span>{i + 1}</span>{s.label}</a>)}
      </nav>

      <Section id="overview-kpis" n={1} title="Executive overview & key highlights">
        <div className="cco-kpis">
          {heroKpis.map((k) => (
            <div key={k.label} className="cco-kpi">
              <span className="cco-kpi-label">{k.label}</span>
              <span className="cco-kpi-value">{k.value}</span>
              <span className="cco-kpi-sar">{k.sar}</span>
              <p>{k.body}</p>
              <Src ids={k.src} />
            </div>
          ))}
        </div>
      </Section>

      <Section id="method" n={2} title="Study methodology & CCO decision framework">
        <h3 className="cco-h3">2.1 Five-step standard market study methodology</h3>
        <ol className="cco-steps">
          {methodSteps.map((s, i) => <li key={s.title}><span>{i + 1}</span><b>{s.title}</b><p>{s.body}</p></li>)}
        </ol>
        <h3 className="cco-h3">2.2 CCO commercial decision scorecard</h3>
        <div className="card table-wrap">
          <table>
            <thead><tr><th>Evaluation criterion</th><th>Core commercial question</th><th>Rating</th><th>KSA market attractiveness &amp; evidence</th></tr></thead>
            <tbody>
              {scorecard.map((r) => (
                <tr key={r.criterion}><td><b>{r.criterion}</b></td><td>{r.question}</td><td><span className={`cco-rate ${ratingTone(r.rating)}`}>{r.rating}</span></td><td>{r.evidence} <Src ids={r.src} /></td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="scope" n={3} title="Proposed AI consulting unit scope & offerings">
        <p className="cco-lead">The unit operates as a <b>high-margin advisory spearhead</b> (&quot;Land &amp; Expand&quot;) that opens doors to larger downstream implementation contracts across <b>4 Core Service Pillars</b>:</p>
        <div className="cco-pillars">
          {pillars.map((p, i) => (
            <div key={p.title} className="cco-pillar">
              <span className="cco-pillar-n">{i + 1}</span>
              <h3>{p.title}</h3>
              <ul>{p.items.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="sizing" n={4} title="Market sizing (TAM / SAM / SOM) & target segments">
        <h3 className="cco-h3">4.1 KSA AI market benchmarks (2026)</h3>
        <div className="cco-bench">
          {benchmarks.map((b) => (
            <div key={b.label} className="cco-kpi">
              <span className="cco-kpi-label">{b.label}</span>
              <span className="cco-kpi-value">{b.value}</span>
              <span className="cco-kpi-sar">{b.sar} · {b.note}</span>
              <Src ids={[b.src]} />
            </div>
          ))}
        </div>

        <h3 className="cco-h3">4.2 Consulting unit TAM / SAM / SOM (2026)</h3>
        <div className="cco-tiers">
          {tiers.map((t) => (
            <div key={t.tier} className={`cco-tier cco-tier-${t.tier.toLowerCase()}`}>
              <span className="cco-tier-tag">{t.tier}</span>
              <span className="cco-tier-name">{t.name}</span>
              <span className="cco-tier-usd">{t.sar}</span>
              <span className="cco-tier-sar">{t.usd}</span>
              <p>{t.def}</p>
              <p className="cco-tier-basis"><b>Basis:</b> {t.basis}</p>
              <Src ids={t.src} />
            </div>
          ))}
        </div>

        <div className="cco-charts">
          <div className="card">
            <h3 className="card-title">KSA AI market trajectory (2026–2031)</h3>
            <p className="card-sub">SAR billions · dashed line shows the trend (+29.1% CAGR) · hover for USD</p>
            <TrajectoryChart data={trajectory} />
            <Src ids={["mnm"]} />
          </div>
          <div className="card">
            <h3 className="card-title">Consulting market funnel: TAM → SAM → SOM</h3>
            <p className="card-sub">Midpoints of each range, in SAR</p>
            <FunnelChart data={funnel} />
          </div>
          <div className="card">
            <h3 className="card-title">SAM target entities breakdown (~685 core accounts)</h3>
            <p className="card-sub">Sources: Saudi Exchange / MC, DGA / my.gov.sa, PIF Annual Report, SAMA / IA, CST</p>
            <EntitiesDonut data={samEntities} total="~685" />
          </div>
          <div className="card">
            <h3 className="card-title">KSA government AI readiness &amp; compliance gap</h3>
            <p className="card-sub">% of government entities</p>
            <ReadinessChart data={readiness} />
            <div className="cco-gap"><b>37% gap</b> between mandated and full regulatory compliance: our Governance Consulting opportunity.</div>
            <Src ids={["sdaia"]} />
          </div>
        </div>
      </Section>

      <Section id="competition" n={5} title="Competitive landscape & pricing benchmarks">
        <h3 className="cco-h3">5.1 Competitive positioning matrix</h3>
        <div className="card table-wrap">
          <table>
            <thead><tr><th>Competitor tier</th><th>Key players in KSA</th><th>Strengths</th><th>Weaknesses / market gap</th><th>Our strategic sweet spot</th></tr></thead>
            <tbody>
              {competitors.map((c) => (
                <tr key={c.tier}><td><b>{c.tier}</b></td><td>{c.players}</td><td>{c.strengths}</td><td>{c.gap}</td><td className="cco-sweet">{c.sweet}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3 className="cco-h3">5.2 Indicative consulting pricing packages (KSA market)</h3>
        <div className="card table-wrap">
          <table>
            <thead><tr><th>Consulting package</th><th>Typical duration</th><th className="n">Target price range (SAR)</th><th className="n">Equivalent (USD)</th><th>Strategic role</th></tr></thead>
            <tbody>
              {packages.map((p) => (
                <tr key={p.name}><td><b>{p.name}</b></td><td>{p.duration}</td><td className="n"><b>{p.sar}</b></td><td className="n">{p.usd}</td><td>{p.role}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="swot" n={6} title="SWOT analysis">
        <div className="cco-swot">
          {swot.map((q) => (
            <div key={q.key} className={`cco-swot-q cco-swot-${q.key}`}>
              <h3>{q.title}</h3>
              <ul>{q.items.map((x) => { const [head, ...rest] = x.text.split(": "); return <li key={x.text}><b>{head}:</b> {rest.join(": ")} {x.src && <Src ids={[x.src]} />}</li>; })}</ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="roadmap" n={7} title="Executive recommendation & phased launch roadmap">
        <div className="cco-verdict">
          <span>Recommendation to CCO</span>
          <b>Conditional GO: Lean Incubation Launch</b>
          <p>Rather than committing high fixed overhead upfront, we recommend a <b>3-Phase Lean Launch over 6 Months</b> with strict commercial gates.</p>
        </div>
        <div className="cco-phases">
          {phases.map((p) => (
            <div key={p.phase} className="cco-phase">
              <span className="cco-phase-tag">{p.phase} · {p.months}</span>
              <h3>{p.title}</h3>
              <ul>{p.items.map((x) => <li key={x}>{x}</li>)}</ul>
              {p.gate && <div className="cco-gate">{p.gate}</div>}
            </div>
          ))}
        </div>

        <h3 className="cco-h3">7.1 Team &amp; initial operating costs (first 6 months)</h3>
        <div className="cco-cost-grid">
          <div className="card">
            <div className="cco-cost-head"><span className="cco-cost-tag cco-c-core">Always-On / Core Allocated Team</span><b>Monthly baseline = {sarN(coreMonthly)} / month | {sarN(coreMonthly * 6)} for 6 months</b></div>
            <table className="cco-cost-table"><tbody>
              {coreTeam.map((r) => <tr key={r.role}><td><b>{r.role}</b><small>{r.fte}</small></td><td className="n">{sarN(r.monthly)} / month</td></tr>)}
            </tbody></table>
            <div className="cco-cost-head" style={{ marginTop: 16 }}><span className="cco-cost-tag cco-c-od">On-Demand Specialists (Variable)</span><b>Activated only during active client engagements, PoCs, or architecture work</b></div>
            <table className="cco-cost-table"><tbody>
              {onDemand.map((r) => <tr key={r.role}><td><b>{r.role}</b><small>On-Demand</small></td><td className="n">{r.monthly}<small>{r.six}</small></td></tr>)}
            </tbody></table>
            <div className="cco-cost-head" style={{ marginTop: 16 }}><span className="cco-cost-tag cco-c-opex">Initial Non-Headcount OpEx</span></div>
            <table className="cco-cost-table"><tbody>
              <tr><td><b>{nonHeadcount.label}</b></td><td className="n">{nonHeadcount.monthly}<small>{nonHeadcount.six}</small></td></tr>
            </tbody></table>
          </div>
          <div className="card">
            <h3 className="card-title">6-month initial operating cost composition</h3>
            <p className="card-sub">SAR · low and high estimates · hover for each component</p>
            <CostChart data={[
              { name: "Low estimate", core: coreMonthly * 6, od: onDemand.reduce((a, r) => a + r.low, 0), opex: nonHeadcount.low },
              { name: "High estimate", core: coreMonthly * 6, od: onDemand.reduce((a, r) => a + r.high, 0), opex: nonHeadcount.high },
            ]} />
          </div>
        </div>
        <div className="cco-cost-summary">
          {costSummary.map((c, i) => <div key={c.label} className={i === 2 ? "cco-cost-total" : ""}><span>{c.label}</span><b>{c.value}</b></div>)}
        </div>
      </Section>

      <Section id="references" n={8} title="Verified sources & citations">
        <ol className="cco-refs">
          {ccoSources.map((s) => (
            <li key={s.id} id={`ref-${s.n}`}>
              <span className="cco-ref-n">{s.n}</span>
              <div><b>{s.name}:</b> <i>{s.title}</i>{s.detail && <> ({s.detail})</>} — <a href={s.url} target="_blank" rel="noreferrer">{s.site}</a></div>
            </li>
          ))}
        </ol>
      </Section>
    </div>
  );
}
