import { loadInputs, pickScenario } from "@/lib/data";
import { costBasis, project } from "@/lib/model";
import { sarM, sar, num, pct, sarRangeM } from "@/lib/format";
import { PageHeader, Stat, Card, Tag, Note, ScenarioTabs } from "@/components/ui";
import { Capacity, Headcount } from "@/components/charts";

export const dynamic = "force-dynamic";

export default async function Team({ searchParams }: { searchParams: Promise<{ s?: string }> }) {
  const sp = await searchParams;
  const inp = await loadInputs();
  const sc = pickScenario(inp, sp.s);
  const cb = costBasis(inp);
  const p = project(inp, sc);
  const first = p.rows[0];
  const last = p.rows.at(-1)!;
  const st = inp.settings;

  return (
    <>
      <PageHeader eyebrow="Operating model" title="Team, capacity and hiring plan" lead="The study launches with two permanent roles plus shared part-time capacity. This page tests whether that team can deliver the revenue targets, and adds a hiring plan that grows only with demand.">
        <ScenarioTabs scenarios={inp.scenarios} active={sc.key} path="/team" />
      </PageHeader>

      <div className="grid g4">
        <Stat label="Initial team" value={`${num(cb.permanentCount)} + ${num(cb.sharedFte, 2)} FTE`} sub="Permanent + shared part-time" />
        <Stat label="Annual people cost" value={sarRangeM(cb.peopleLow, cb.peopleHigh)} sub={`Salaries ${sarM(cb.salaryAnnual)} + ${num(st.overheadLowPct)}–${num(st.overheadHighPct)}% overhead`} />
        <Stat label="Current team capacity" value={sarM(first.currentCapacity)} sub={`${num(cb.currentDeliveryFte, 2)} delivery FTE × ${sarM(p.capacityPerFte)}/FTE`} tone={first.currentCapacity < first.revenue ? "bad" : "good"} />
        <Stat label={`Added by ${last.year}`} value={`${last.newHires} + ${last.supportHires}`} sub="Consultants + manager/BD/PMO roles" />
      </div>

      <div className="callout warn">
        <strong>Capacity check:</strong> at {num(st.workingDays)} days × {pct(sc.utilization / 100)} utilization × {sar(st.dayRate)} per day, one delivery FTE bills about {sarM(p.capacityPerFte)} a year.
        The initial team can deliver about {sarM(first.currentCapacity, 1)} a year (with {num(st.subcontractPct)}% subcontracted), against a {first.year} target of {sarM(first.revenue, 1)} and a {last.year} target of {sarM(last.revenue, 1)}.
        The plan below adds consultants each year when the gap exceeds {num(st.hiringTolerance, 2)} FTE.
      </div>

      <div className="grid g2">
        <Card title="Revenue target vs current team capacity" subtitle={`${sc.name} scenario`}>
          <Capacity data={p.rows.map((r) => ({ year: r.year, revenue: r.revenue, capacity: r.currentCapacity }))} />
        </Card>
        <Card title="Team size by year (FTE)" subtitle="Hiring tied to revenue; nobody is released in later years">
          <Headcount data={p.rows.map((r) => ({ year: r.year, core: +(cb.permanentCount + cb.sharedFte).toFixed(2), consultants: r.newHires, support: r.supportHires }))} />
        </Card>
      </div>

      <div className="stack">
        <Card title="Initial team (study section 7)">
          <div className="table-wrap">
            <table>
              <thead><tr><th>Role</th><th>Staffing</th><th className="n">Monthly</th><th className="n">Annual</th><th className="n">Billable share</th></tr></thead>
              <tbody>
                {cb.roles.map((r) => (
                  <tr key={r.id}><td><b>{r.name}</b></td><td>{r.staffing}</td><td className="n">{sar(r.monthlyCost)}</td><td className="n">{sar(r.annual)}</td><td className="n">{pct(r.deliveryShare)}</td></tr>
                ))}
                <tr className="total"><td>Total</td><td>{num(cb.permanentCount)} permanent + shared</td><td className="n">{sar(cb.salaryMonthly)}</td><td className="n">{sar(cb.salaryAnnual)}</td><td className="n">{num(cb.currentDeliveryFte, 2)} FTE</td></tr>
                <tr className="sub"><td colSpan={3}>Employer overhead ({num(st.overheadLowPct)}–{num(st.overheadHighPct)}%)</td><td className="n">{sar(cb.overheadLow)}–{sar(cb.overheadHigh)}</td><td></td></tr>
              </tbody>
            </table>
          </div>
          <Note><Tag kind="study">Study</Tag> roles and allocated monthly cost. <Tag kind="planning">Planning assumption</Tag> billable share (the Practice Lead spends most time on sales and management).</Note>
        </Card>
        <Card title="Hiring plan by year">
          <div className="table-wrap">
            <table>
              <thead><tr><th>Year</th><th className="n">Delivery FTE needed</th><th className="n">Added consultants</th><th className="n">New this year</th><th className="n">Support roles</th><th className="n">Total team FTE</th><th className="n">People cost</th></tr></thead>
              <tbody>
                {p.rows.map((r) => (
                  <tr key={r.year}><td><b>{r.year}</b></td><td className="n">{num(r.requiredDeliveryFte, 1)}</td><td className="n">{r.newHires}</td><td className="n">{r.hiresThisYear}</td><td className="n">{r.supportHires}</td><td className="n">{num(r.headcount, 2)}</td><td className="n">{sarM(r.costCorePeople + r.costNewHires + r.costSupport)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <Note><Tag kind="planning">Planning assumption</Tag> each added consultant costs {sar(st.newHireMonthly)}/month and each manager/BD/PMO role {sar(st.supportMonthly)}/month, plus overhead and {num(st.salaryEscalationPct)}% annual escalation. One support role is added per {num(st.supportRatio)} consultants. Hire only against signed backlog and confirm with HR (Saudization requirements apply).</Note>
        </Card>
      </div>
    </>
  );
}
