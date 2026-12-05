import { loadInputs } from "@/lib/data";
import { project, costBasis, market, costCurve } from "@/lib/model";
import { sarM, num, pct, sarRangeM } from "@/lib/format";
import { PageHeader, Card, Stat } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function Recommendation() {
  const inp = await loadInputs();
  const base = inp.scenarios.find((s) => s.key === "base") ?? inp.scenarios[0];
  const cons = inp.scenarios.find((s) => s.key === "conservative") ?? base;
  const p = project(inp, base);
  const pc = project(inp, cons);
  const cb = costBasis(inp);
  const mk = market(inp);
  const be = costCurve(inp, base, 0);
  const first = p.rows[0];
  const st = inp.settings;

  return (
    <>
      <PageHeader eyebrow="Management decision" title="Recommendation" lead="Approve a lean AI Consulting Unit for 2027, with funding released in stages against six-month gates." />

      <div className="hero">
        <span className="verdict">DECISION REQUESTED</span>
        <h2>Establish the Nabeh AI Consulting Unit in {first.year} as a phased, gate-controlled investment.</h2>
        <p>Validate demand through Nabeh&apos;s {num(st.existingCustomers)} existing relationships and selected target accounts, launch a focused advisory portfolio, and operate with two permanent core roles plus shared part-time resources. Scale the team only when pipeline, wins and utilization justify it.</p>
      </div>

      <div className="grid g4">
        <Stat label="Setup budget" value={sarRangeM(st.setupLow, st.setupHigh)} sub="One-time, in principle" />
        <Stat label="Year-1 operating envelope" value={sarRangeM(cb.opexLow, cb.opexHigh)} sub="Initial team + other opex" />
        <Stat label="Working funding to reserve" value={sarM(Math.max(p.totals.peakFunding, pc.totals.peakFunding), 2)} sub="Peak need, base vs conservative" />
        <Stat label={`${first.year} break-even revenue`} value={sarM(be.breakEven, 2)} sub={`Target ${sarM(first.revenue, 2)}`} />
      </div>

      <div className="grid g2">
        <Card title="Management is asked to approve">
          <ol className="clean">
            <li>Establishment of the AI Consulting Unit from {first.year}, positioned as practical, delivery-informed AI advisory.</li>
            <li>The one-time setup budget of {sarM(st.setupLow, 2)}–{sarM(st.setupHigh, 2)} and the annual operating envelope of {sarM(cb.opexLow, 2)}–{sarM(cb.opexHigh, 2)} in principle, subject to Finance and HR validation.</li>
            <li>Two permanent hires (Practice Lead, Strategy/Assessment Consultant) and formal allocation of shared resources with internal chargeback.</li>
            <li>A hiring plan of up to {p.totals.hires2030} additional consultants and {p.totals.support2030} support role(s) by {p.rows.at(-1)!.year}, released only at decision gates.</li>
            <li>Six-month reviews against qualified pipeline, wins, revenue, utilization, client conversion and delivery margin.</li>
          </ol>
        </Card>
        <Card title="Why this is a sound bet">
          <ul className="clean">
            <li>Addressable market of {sarM(mk.tam, 1)} a year; the {p.rows.at(-1)!.year} target equals {pct(p.rows.at(-1)!.impliedSamShare, 1)} of SAM.</li>
            <li>Base case: {sarM(p.totals.revenue, 1)} revenue and {sarM(p.totals.profit, 1)} operating profit over {p.rows.length} years ({pct(p.totals.margin)} margin).</li>
            <li>Even the conservative case ({num(cons.revenueFactor * 100)}% of targets) earns {sarM(pc.totals.profit, 1)} with payback {pc.totals.paybackYear ? `by ${pc.totals.paybackYear}` : "beyond the plan"}.</li>
            <li>Downside is limited: the launch team is small, and hiring stops if gates are missed.</li>
          </ul>
        </Card>
      </div>

      <div className="grid g3">
        <Card title="First 90 days">
          <ul className="clean">
            <li>Hire the Practice Lead; package readiness, NAII and use-case offers.</li>
            <li>Segment the {num(st.existingCustomers)} customers; shortlist 40–60 priority accounts.</li>
            <li>Publish pricing, proposal templates and two case studies.</li>
          </ul>
        </Card>
        <Card title="Conditions">
          <ul className="clean">
            <li>Finance validates salaries, overhead, chargeback and revenue recognition.</li>
            <li>Named-account qualification of the {num(mk.samAccounts)} SAM accounts.</li>
            <li>Balanced public/private pipeline given public-sector spend restraint.</li>
          </ul>
        </Card>
        <Card title="Stop / re-scope triggers">
          <ul className="clean">
            <li>Fewer than 3 signed engagements at Gate 1 (Jun {first.year}).</li>
            <li>Utilization below 50% for two consecutive quarters.</li>
            <li>Collections beyond {num(st.dsoDays + 60)} days on major accounts.</li>
          </ul>
        </Card>
      </div>
    </>
  );
}
