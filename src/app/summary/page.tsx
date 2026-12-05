import { loadInputs, pickScenario } from "@/lib/data";
import { market, project, costBasis, funnel, costCurve } from "@/lib/model";
import { sarM, num, pct } from "@/lib/format";
import { PageHeader, Stat, Card, ScenarioTabs } from "@/components/ui";
import { RevenueCost, HBar } from "@/components/charts";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function Home({ searchParams }: { searchParams: Promise<{ s?: string }> }) {
  const sp = await searchParams;
  const inp = await loadInputs();
  const sc = pickScenario(inp, sp.s);
  const mk = market(inp);
  const p = project(inp, sc);
  const cb = costBasis(inp);
  const fn = funnel(inp, sc);
  const be = costCurve(inp, sc, 0);
  const first = p.rows[0];
  const last = p.rows.at(-1)!;
  const t = p.totals;

  return (
    <>
      <PageHeader eyebrow="Executive summary" title="Nabeh AI Consulting Unit" lead={<>High-level feasibility study and business case for a dedicated AI advisory unit in Saudi Arabia, launching in {first?.year ?? 2027} and scaling to {last?.year ?? 2030}.</>}>
        <ScenarioTabs scenarios={inp.scenarios} active={sc.key} path="/summary" />
      </PageHeader>

      <div className="hero">
        <span className="verdict">RECOMMENDATION · PROCEED WITH A PHASED LAUNCH</span>
        <h2>A {sarM(mk.tam, 1)} addressable market, a warm channel of {num(inp.settings.existingCustomers)} customers, and a path to {sarM(last.revenue, 1)} revenue by {last.year}.</h2>
        <p>
          In the <b>{sc.name.toLowerCase()}</b> scenario the unit earns {sarM(t.revenue, 1)} over {p.rows.length} years with {sarM(t.profit, 1)} cumulative operating profit ({pct(t.margin)} margin).
          It needs up to {sarM(t.peakFunding, 2)} of working funding and {t.paybackYear ? `pays back by ${t.paybackYear}` : "does not pay back within the plan"}.
          Delivering the targets requires growing from {num(cb.currentDeliveryFte, 1)} delivery FTE today to about {num(cb.currentDeliveryFte + t.hires2030, 1)} by {last.year}: hiring must be tied to signed work, reviewed every six months.
        </p>
      </div>

      <div className="grid g4">
        <Stat label="TAM" value={sarM(mk.tam, 1)} sub={`${num(mk.selectedAccounts)} selected accounts`} />
        <Stat label="SAM" value={sarM(mk.sam, 1)} sub={`${num(mk.samAccounts)} serviceable accounts`} />
        <Stat label={`SOM by ${last.year}`} value={sarM(mk.som, 1)} sub={`${num(mk.somPct)}% capture of SAM`} />
        <Stat label={`${last.year} revenue (${sc.name})`} value={sarM(last.revenue, 1)} sub={`${pct(last.impliedSamShare, 1)} of SAM`} />
      </div>
      <div className="grid g4">
        <Stat label={`Operating profit ${first.year}–${last.year}`} value={sarM(t.profit, 1)} sub={`${pct(t.margin)} cumulative margin`} tone={t.profit >= 0 ? "good" : "bad"} />
        <Stat label="Peak funding need" value={sarM(t.peakFunding, 2)} sub="Incl. setup and collection delays" />
        <Stat label="Payback (cash)" value={t.paybackYear ? String(t.paybackYear) : "Beyond plan"} sub={t.firstProfitYear ? `First profitable year: ${t.firstProfitYear}` : "No profitable year in plan"} />
        <Stat label={`${first.year} break-even revenue`} value={sarM(be.breakEven, 2)} sub={`vs ${sarM(first.revenue, 2)} target · ≈${num(first.breakEvenEngagements, 0)} engagements`} />
      </div>

      <div className="grid g2">
        <Card title="Revenue, cost and operating profit" subtitle={`${sc.name} scenario, SAR per year`}>
          <RevenueCost data={p.rows.map((r) => ({ year: r.year, revenue: r.revenue, cost: r.totalCost, profit: r.operatingProfit }))} />
        </Card>
        <Card title="Market layers" subtitle="Account-based TAM / SAM / SOM, annual consulting spend">
          <HBar data={[{ label: "TAM: 2,000 selected accounts", value: mk.tam }, { label: `SAM: ${num(mk.samAccounts)} serviceable`, value: mk.sam }, { label: `SOM: ${num(mk.somPct)}% of SAM`, value: mk.som }, { label: `${first.year} revenue target`, value: first.revenue }]} height={300} />
        </Card>
      </div>

      <div className="grid g3">
        <Card title="Why now">
          <ul className="clean">
            <li>2026 is Saudi Arabia&apos;s <b>Year of AI</b>; SDAIA&apos;s <b>National AI Index</b> puts every government entity on a readiness cycle.</li>
            <li>Saudi Arabia is the GCC&apos;s largest consulting market (<b>$4.3bn</b> in 2024), and buyers are shifting budgets toward AI.</li>
            <li>Clients now favour practical, delivery-linked advice: Nabeh&apos;s core strength.</li>
          </ul>
          <p className="note"><Link href="/market">Market drivers and sources →</Link></p>
        </Card>
        <Card title="What must be true">
          <ul className="clean">
            <li>Win ≈{num(first.engagements, 0)} engagements in {first.year} (avg fee {sarM(p.avgDeal, 2)}); the existing-customer funnel yields ≈{num(fn.wins, 1)}.</li>
            <li>Hold ≥{pct(sc.utilization / 100)} billable utilization at a {num(inp.settings.dayRate)} SAR day rate.</li>
            <li>Add {t.hires2030} consultants and {t.support2030} support role(s) by {last.year}, only against signed pipeline.</li>
          </ul>
          <p className="note"><Link href="/team">Capacity and hiring plan →</Link></p>
        </Card>
        <Card title="Main risks">
          <ul className="clean">
            <li>Public-sector consulting spend restraint and payment delays (reported May 2026).</li>
            <li>Targets exceed the current team&apos;s capacity of ≈{sarM(first.currentCapacity, 1)} a year.</li>
            <li>Competition from Big 4, strategy houses and national champions.</li>
          </ul>
          <p className="note"><Link href="/risks">Risk matrix and decision gates →</Link></p>
        </Card>
      </div>
    </>
  );
}
