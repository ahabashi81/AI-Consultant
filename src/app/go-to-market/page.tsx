import { loadInputs, pickScenario, loadCompetitors } from "@/lib/data";
import { funnel, project } from "@/lib/model";
import { sarM, num, pct } from "@/lib/format";
import { positioning } from "@/lib/content";
import { PageHeader, Stat, Card, Tag, Note, ScenarioTabs } from "@/components/ui";
import { HBar, Positioning } from "@/components/charts";

export const dynamic = "force-dynamic";

export default async function GoToMarket({ searchParams }: { searchParams: Promise<{ s?: string }> }) {
  const sp = await searchParams;
  const [inp, comps] = await Promise.all([loadInputs(), loadCompetitors()]);
  const sc = pickScenario(inp, sp.s);
  const fn = funnel(inp, sc);
  const p = project(inp, sc);
  const dots = (n: number) => "●".repeat(Math.max(0, Math.min(5, n))) + "○".repeat(Math.max(0, 5 - n));

  return (
    <>
      <PageHeader eyebrow="Go-to-market" title="Sales funnel and competitive position" lead={`Launch-year demand starts with Nabeh's ${num(inp.settings.existingCustomers)} existing customer relationships. The funnel below shows how many engagements they can realistically produce, and how much new-logo selling is needed on top.`}>
        <ScenarioTabs scenarios={inp.scenarios} active={sc.key} path="/go-to-market" />
      </PageHeader>

      <div className="grid g4">
        <Stat label={`Engagements needed ${fn.year}`} value={num(fn.needed, 1)} sub={`${sarM(p.rows[0].revenue)} ÷ ${sarM(p.avgDeal)} avg fee`} />
        <Stat label="Wins from existing customers" value={num(fn.wins, 1)} sub={`≈ ${sarM(fn.winsRevenue)} revenue`} />
        <Stat label="Gap to fill with new logos" value={num(fn.gap, 1)} sub={`≈ ${num(fn.newLogoProposals, 0)} new-logo proposals at ${num(sc.winRate)}% win rate`} tone={fn.gap > 0 ? "bad" : "good"} />
        <Stat label="Pipeline coverage needed" value={`${num(100 / sc.winRate, 1)}×`} sub={`${sarM(p.rows[0].pipelineNeeded, 1)} of proposals in ${fn.year}`} />
      </div>

      <div className="grid g2">
        <Card title={`Existing-customer funnel, ${fn.year}`} subtitle={`${sc.name} scenario · win rate ${num(sc.winRate)}%`}>
          <HBar data={fn.stages.map((s) => ({ label: s.stage, value: s.value }))} format="num" />
          <Note><Tag kind="planning">Planning assumption</Tag> conversion rates: {num(inp.settings.qualifiedPct)}% qualified, {num(inp.settings.opportunityPct)}% to opportunity, {num(inp.settings.proposalPct)}% to proposal, {num(sc.winRate)}% win rate. Validate with a named-account review of the 227 customers.</Note>
        </Card>
        <Card title="Commercial requirement by year">
          <div className="table-wrap">
            <table>
              <thead><tr><th>Year</th><th className="n">Engagements</th><th className="n">Proposals needed</th><th className="n">Proposal value</th></tr></thead>
              <tbody>
                {p.rows.map((r) => (
                  <tr key={r.year}><td><b>{r.year}</b></td><td className="n">{num(r.engagements, 1)}</td><td className="n">{num(r.proposalsNeeded, 0)}</td><td className="n">{sarM(r.pipelineNeeded, 1)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <Note>Proposals needed = engagements ÷ win rate. By {p.rows.at(-1)!.year} the unit must submit about {num(p.rows.at(-1)!.proposalsNeeded, 0)} proposals a year, roughly {num(p.rows.at(-1)!.proposalsNeeded / 12, 1)} a month, which needs a dedicated business-development role.</Note>
        </Card>
      </div>

      <div className="grid g2">
        <Card title="Competitive positioning" subtitle="Bubble size = local presence. Scores are planning judgements, editable in Settings.">
          <Positioning data={comps.map((c) => ({ name: c.name.replace(/ \(.*\)/, ""), x: c.aiDelivery, y: c.priceLevel, z: c.localPresence, nabeh: c.isNabeh }))} />
        </Card>
        <Card title="Nabeh's right to win">
          <ul className="clean">{positioning.map((x) => <li key={x}>{x}</li>)}</ul>
          <div className="callout" style={{ marginTop: 16, marginBottom: 0 }}>
            <strong>Recommended positioning:</strong> practical, delivery-informed AI advisory that helps organizations assess readiness, prioritize use cases, and turn AI ambitions into a strategy and actionable roadmap, at a price point below the Big 4 and strategy houses.
          </div>
        </Card>
      </div>

      <Card title="Competitor landscape">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Provider</th><th>Type</th><th>Strengths</th><th>Weaknesses vs Nabeh</th><th>Price</th><th>AI delivery</th><th>Local</th></tr></thead>
            <tbody>
              {comps.map((c) => (
                <tr key={c.id} style={c.isNabeh ? { background: "#F6F4FF" } : undefined}>
                  <td><b>{c.name}</b></td><td>{c.type}</td><td>{c.strengths}</td><td>{c.weaknesses}</td>
                  <td style={{ color: "#5B4BC4", whiteSpace: "nowrap" }} title={`${c.priceLevel}/5`}>{dots(c.priceLevel)}</td>
                  <td style={{ color: "#5B4BC4", whiteSpace: "nowrap" }} title={`${c.aiDelivery}/5`}>{dots(c.aiDelivery)}</td>
                  <td style={{ color: "#5B4BC4", whiteSpace: "nowrap" }} title={`${c.localPresence}/5`}>{dots(c.localPresence)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Note><Tag kind="planning">Planning assumption</Tag> Scores (1–5) are qualitative judgements for discussion, not measured data. Market context: PwC was suspended from new PIF advisory work in 2025, and government entities reportedly paused new consulting contracts in May 2026 (see Market drivers).</Note>
      </Card>
    </>
  );
}
