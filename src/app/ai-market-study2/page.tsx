import {
  ccoSources, ccoSections, heroKpis, methodSteps, scorecard, pillars, benchmarks, tiers, trajectory, funnel,
  samEntities, readiness, competitors, packages, swot, phases, decisionScores, coreTeam, onDemand, nonHeadcount, costSummary, type SourceId,
} from "@/lib/ai-market-study2";
import { TrajectoryChart, FunnelChart, EntitiesDonut, ReadinessChart, CostChart } from "@/components/cco-charts";

const sarN = (v: number) => "SAR " + v.toLocaleString("en-US");
const coreMonthly = coreTeam.reduce((a, r) => a + r.monthly, 0);

export const metadata = { title: "AI Consultation Market Study 2" };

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


const RATING: Record<string, { score: number; color: string }> = {
  "Very High": { score: 5, color: "#1E7F55" },
  High: { score: 4, color: "#3A6FD9" },
  Favorable: { score: 4, color: "#C96A1E" },
};
const STEP_COLORS = ["#5B4BC4", "#6A5FD6", "#6A85FF", "#4FA3E0", "#2E9E6F"];
const STEP_ICONS = ["target", "chart", "compass", "puzzle", "flag"] as const;
const SC_ICONS = ["trend", "shield", "star", "handshake", "coins"] as const;
type IconName = (typeof STEP_ICONS)[number] | (typeof SC_ICONS)[number];

const ICONS: Record<IconName, React.ReactNode> = {
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" /></>,
  chart: <><path d="M4 20V10" /><path d="M10 20V4" /><path d="M16 20v-7" /><path d="M22 20H2" /></>,
  compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5z" /></>,
  puzzle: <><path d="M4 7h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4h-4a2 2 0 1 0-4 0H4v-4a2 2 0 1 0 0-4z" /></>,
  flag: <><path d="M5 21V4" /><path d="M5 4h11l-2 4 2 4H5" /></>,
  trend: <><path d="m3 17 6-6 4 4 8-8" /><path d="M15 7h6v6" /></>,
  shield: <><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" /><path d="m9 12 2 2 4-4" /></>,
  star: <><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" /></>,
  handshake: <><path d="m11 17 2 2a1.4 1.4 0 0 0 2-2" /><path d="m14 14 2.5 2.5a1.4 1.4 0 0 0 2-2l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1.4 1.4 0 0 1-2-2L10 7" /><path d="M21 13 18 10" /><path d="M3 13l5 5" /><path d="M3 7l3-3 4 3" /></>,
  coins: <><ellipse cx="9" cy="7" rx="6" ry="3" /><path d="M3 7v5c0 1.7 2.7 3 6 3s6-1.3 6-3V7" /><path d="M9 15v2c0 1.7 2.7 3 6 3s6-1.3 6-3v-5c0-1.7-2.7-3-6-3" /></>,
};
function Icon({ name }: { name: IconName }) {
  return <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{ICONS[name]}</svg>;
}


export default function AiMarketStudy2() {
  return (
    <div className="cco">
      <header className="cco-hero" id="overview">
        <span className="cco-eyebrow">Market study · Saudi Arabia · 2026</span>
        <h1>AI Consultation Market Study: Saudi Arabia (2026)</h1>
        <p>Is there a real market for a specialized AI consulting unit in Saudi Arabia, and how should we enter it? This study sizes the opportunity, maps the competition, and recommends a lean, gated launch.</p>
      </header>

      <nav className="cco-nav" aria-label="Study sections">
        {ccoSections.map((s, i) => <a key={s.id} href={`#${s.id}`}><span>{i + 1}</span>{s.label}</a>)}
      </nav>

      <Section id="summary" n={1} title="Executive summary">
        <div className="glance">
          <div className="glance-item" style={{ "--g-c": "#5B4BC4" } as React.CSSProperties}><span className="glance-q">The market</span><span className="glance-a">SAR 13.40B</span><span className="glance-s">KSA AI market in 2026, growing 29.1% a year to SAR 80.21B by 2031</span></div>
          <div className="glance-item" style={{ "--g-c": "#3A93D9" } as React.CSSProperties}><span className="glance-q">Our reachable market</span><span className="glance-a">SAR 525M – 825M</span><span className="glance-s">SAM: consulting spend across ~685 target entities</span></div>
          <div className="glance-item" style={{ "--g-c": "#E07B39" } as React.CSSProperties}><span className="glance-q">Year-1 target</span><span className="glance-a">SAR 5.63M – 11.25M</span><span className="glance-s">8–15 contracts at SAR 450K – 750K each</span></div>
          <div className="glance-item" style={{ "--g-c": "#B5468F" } as React.CSSProperties}><span className="glance-q">Investment</span><span className="glance-a">SAR 598K – 738K</span><span className="glance-s">Initial operating cost for the first 6 months</span></div>
          <a href="#roadmap" className="glance-item glance-go" style={{ textDecoration: "none" }}><span className="glance-q">Decision</span><span className="glance-a">Conditional GO</span><span className="glance-s">Lean 6-month launch with commercial gates →</span></a>
        </div>
        <h3 className="cco-h3">Key evidence</h3>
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

      <Section id="sizing" n={2} title="Market sizing (TAM / SAM / SOM) & target segments">
        <h3 className="cco-h3">2.1 KSA AI market benchmarks (2026)</h3>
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

        <h3 className="cco-h3">2.2 Consulting unit TAM / SAM / SOM (2026)</h3>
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

      <Section id="competition" n={4} title="Competitive landscape & pricing benchmarks">
        <h3 className="cco-h3">4.1 Competitive positioning matrix</h3>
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
        <h3 className="cco-h3">4.2 Indicative consulting pricing packages (KSA market)</h3>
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

      <Section id="swot" n={5} title="SWOT analysis">
        <div className="cco-swot">
          {swot.map((q) => (
            <div key={q.key} className={`cco-swot-q cco-swot-${q.key}`}>
              <h3>{q.title}</h3>
              <ul>{q.items.map((x) => { const [head, ...rest] = x.text.split(": "); return <li key={x.text}><b>{head}:</b> {rest.join(": ")} {x.src && <Src ids={[x.src]} />}</li>; })}</ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="costs" n={6} title="Team & initial operating costs (first 6 months)">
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

      <Section id="roadmap" n={7} title="Recommendation & phased launch roadmap">
        <div className="cco-verdict">
          <span>Recommendation</span>
          <b>Conditional GO: Lean Incubation Launch</b>
          <p>Rather than committing high fixed overhead upfront, we recommend a <b>3-Phase Lean Launch over 6 Months</b> with strict commercial gates.</p>
        </div>
        <h3 className="cco-h3">Why GO: decision scorecard</h3>
        <div className="ds-strip">
          {Object.entries(RATING).map(([k, v]) => {
            const n = decisionScores.filter((r) => r.rating === k).length;
            return n ? <div key={k} className="ds-strip-item" style={{ borderColor: v.color }}><b style={{ color: v.color }}>{n}</b><span>{k}</span></div> : null;
          })}
          <div className="ds-strip-note">5 decision criteria · each with a measurable number and the target it is judged against</div>
        </div>
        <div className="ds-grid">
          {decisionScores.map((r, i) => {
            const rt = RATING[r.rating] ?? { score: 3, color: "#8A72FB" };
            return (
              <div key={r.criterion} className={`ds-card ds-${r.tone}`}>
                <div className="ds-top">
                  <div className="sc-icon" style={{ background: `${rt.color}18`, color: rt.color }}><Icon name={SC_ICONS[i]} /></div>
                  <div><b className="ds-name">{r.criterion}</b><span className="ds-q">{r.question}</span></div>
                  <span className="sc-badge" style={{ background: `${rt.color}1F`, color: rt.color }}>{r.rating}</span>
                </div>
                <div className={`ds-metric${r.metric.length > 8 ? " ds-metric-long" : ""}`} style={{ color: rt.color }}>{r.metric}</div>
                <p className="ds-label">{r.metricLabel}</p>
                {r.bar && (
                  <div className="ds-bar">
                    <div className="ds-bar-track">
                      <div className="ds-bar-fill" style={{ width: `${(r.bar.value / r.bar.max) * 100}%`, background: rt.color }} />
                      <div className="ds-bar-marker" style={{ left: `${Math.min(100, (r.bar.marker / r.bar.max) * 100)}%` }}><span>{r.bar.markerLabel}</span></div>
                    </div>
                    <small>{r.bar.valueLabel}</small>
                  </div>
                )}
                <div className="ds-target"><span className="ds-target-icon">◎</span>{r.target}</div>
                <div className="ds-foot"><span className={`ds-status ds-status-${r.tone}`}>{r.status}</span><Src ids={r.src} /></div>
              </div>
            );
          })}
        </div>
        <p className="note">Rating scale follows the study. Thresholds are planning yardsticks used to judge each number; gates and Year-1 targets come from the launch plan below.</p>
        <h3 className="cco-h3">Phased launch roadmap</h3>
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

      </Section>

      <Section id="method" n={8} title="Appendix: study methodology">
        <p className="cco-lead">A structured path from defining the offer to a go / no-go decision. Each step answers one question and feeds the next.</p>
        <ol className="mx-flow">
          {methodSteps.map((s, i) => (
            <li key={s.title} className="mx-step" style={{ "--mx-c": STEP_COLORS[i] } as React.CSSProperties}>
              <div className="mx-node"><Icon name={STEP_ICONS[i]} /><span className="mx-num">{i + 1}</span></div>
              <div className="mx-card">
                <span className="mx-kicker">Step {i + 1}</span>
                <b>{s.title}</b>
                <p>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>

      </Section>

      <Section id="references" n={9} title="Verified sources & citations">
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
