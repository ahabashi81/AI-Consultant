import { loadInputs, pickScenario } from "@/lib/data";
import { project, costBasis, costCurve } from "@/lib/model";
import { sarM, sar, num, pct } from "@/lib/format";
import { PageHeader, Stat, Card, Tag, Note, ScenarioTabs } from "@/components/ui";
import { CostStack, Cumulative, BreakEven, ScenarioLines } from "@/components/charts";

export const dynamic = "force-dynamic";

export default async function Financials({ searchParams }: { searchParams: Promise<{ s?: string }> }) {
  const sp = await searchParams;
  const inp = await loadInputs();
  const sc = pickScenario(inp, sp.s);
  const cb = costBasis(inp);
  const p = project(inp, sc);
  const be = costCurve(inp, sc, 0);
  const all = inp.scenarios.map((s) => project(inp, s));
  const first = p.rows[0];
  const t = p.totals;
  const st = inp.settings;

  const line = (label: string, get: (r: (typeof p.rows)[number]) => number, opts: { cls?: string; fmt?: (v: number) => string; neg?: boolean } = {}) => {
    const f = opts.fmt ?? ((v: number) => sarM(v));
    return (
      <tr className={opts.cls}>
        <td>{label}</td>
        {p.rows.map((r) => { const v = get(r); return <td key={r.year} className={`n ${opts.neg && v < 0 ? "neg" : ""}`}>{f(v)}</td>; })}
        <td className="n">{opts.cls === "nototal" ? "" : f(p.rows.reduce((a, r) => a + get(r), 0))}</td>
      </tr>
    );
  };

  return (
    <>
      <PageHeader eyebrow="Financials" title="P&L, break-even and scenarios" lead="A unit-level operating P&L built from the study's cost envelope and revenue targets, with the added hiring plan, subcontracting, variable costs, corporate allocation and collection timing.">
        <ScenarioTabs scenarios={inp.scenarios} active={sc.key} path="/financials" />
      </PageHeader>

      <div className="grid g4">
        <Stat label={`Revenue ${first.year}–${p.rows.at(-1)!.year}`} value={sarM(t.revenue, 1)} sub={`${sc.name} scenario`} />
        <Stat label="Cumulative operating profit" value={sarM(t.profit, 1)} sub={`${pct(t.margin)} margin · ROI on cost ${pct(t.roi)}`} tone={t.profit >= 0 ? "good" : "bad"} />
        <Stat label="Peak funding need" value={sarM(t.peakFunding, 2)} sub={`Setup + losses + ${num(st.dsoDays)}-day collections`} />
        <Stat label="Payback (cumulative cash)" value={t.paybackYear ? String(t.paybackYear) : "Beyond plan"} sub={`${first.year} break-even revenue ${sarM(be.breakEven, 2)}`} />
      </div>

      <Card title={`Operating P&L, ${sc.name} scenario`} subtitle="SAR millions">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Line item</th>{p.rows.map((r) => <th key={r.year} className="n">{r.year}</th>)}<th className="n">Total</th></tr></thead>
            <tbody>
              {line("Revenue", (r) => r.revenue, { cls: "total" })}
              {line("Core team (study roles incl. overhead)", (r) => r.costCorePeople)}
              {line("Added consultants", (r) => r.costNewHires)}
              {line("Added manager / BD / PMO roles", (r) => r.costSupport)}
              {line("Subcontracted delivery", (r) => r.costSubcontract)}
              {line("Other operating expenses (study)", (r) => r.costOtherFixed)}
              {line("Variable costs (travel, bids, workshops)", (r) => r.costVariable)}
              {line("Corporate overhead allocation", (r) => r.costCorporate)}
              {line("One-time setup", (r) => r.costSetup)}
              {line("Total cost", (r) => r.totalCost, { cls: "total" })}
              {line("Operating profit", (r) => r.operatingProfit, { cls: "total", neg: true })}
              <tr className="sub"><td>Operating margin</td>{p.rows.map((r) => <td key={r.year} className="n">{pct(r.margin)}</td>)}<td className="n">{pct(t.margin)}</td></tr>
              {line("Cumulative operating profit", (r) => r.cumulativeProfit, { cls: "nototal", neg: true })}
              {line("Cash flow (after receivables)", (r) => r.cashFlow, { neg: true })}
              {line("Cumulative cash", (r) => r.cumulativeCash, { cls: "nototal", neg: true })}
              {line("Break-even revenue", (r) => r.breakEvenRevenue, { cls: "nototal" })}
              <tr className="sub"><td>Break-even engagements</td>{p.rows.map((r) => <td key={r.year} className="n">{num(r.breakEvenEngagements, 1)}</td>)}<td></td></tr>
            </tbody>
          </table>
        </div>
        <Note><Tag kind="study">Study</Tag> core team, other opex ({sar(st.otherOpexLow)}–{sar(st.otherOpexHigh)}, midpoint used), setup ({sar(st.setupLow)}–{sar(st.setupHigh)}, midpoint used), overhead ({num(cb.overheadPct, 1)}% midpoint), revenue targets. <Tag kind="planning">Planning assumption</Tag> everything else. Excludes tax, financing costs and revenue-recognition timing; confirm with Finance.</Note>
      </Card>

      <div className="grid g2" style={{ marginTop: 18 }}>
        <Card title="Cost build-up by year" subtitle="SAR per year">
          <CostStack data={p.rows.map((r) => ({ year: r.year, core: r.costCorePeople, hires: r.costNewHires + r.costSupport, sub: r.costSubcontract, opex: r.costOtherFixed + r.costVariable + r.costCorporate, setup: r.costSetup }))} />
        </Card>
        <Card title={`Break-even, launch year ${first.year}`} subtitle="Total cost steps up as consultants are added to deliver more revenue">
          <BreakEven data={be.points} breakEven={be.breakEven} target={first.revenue} />
        </Card>
      </div>

      <div className="grid g2">
        <Card title="Cumulative profit and cash" subtitle={`Cash lags profit by ~${num(st.dsoDays)} days of receivables`}>
          <Cumulative data={p.rows.map((r) => ({ year: r.year, profit: r.cumulativeProfit, cash: r.cumulativeCash }))} />
        </Card>
        <Card title="Operating profit by scenario" subtitle="SAR per year">
          <ScenarioLines names={all.map((x) => ({ key: x.scenario.key, name: x.scenario.name }))} data={p.rows.map((r, i) => ({ year: r.year, ...Object.fromEntries(all.map((x) => [x.scenario.key, x.rows[i].operatingProfit])) }))} />
        </Card>
      </div>

      <Card title="Scenario comparison">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Scenario</th><th>Assumptions</th><th className="n">Revenue (4 yrs)</th><th className="n">Operating profit</th><th className="n">Margin</th><th className="n">Peak funding</th><th className="n">Payback</th><th className="n">Consultants added</th></tr></thead>
            <tbody>
              {all.map((x) => (
                <tr key={x.scenario.key} style={x.scenario.key === sc.key ? { background: "#F6F4FF" } : undefined}>
                  <td><b>{x.scenario.name}</b><br /><span className="note" style={{ margin: 0 }}>{x.scenario.description}</span></td>
                  <td style={{ fontSize: 13 }}>Revenue ×{x.scenario.revenueFactor} · utilization {num(x.scenario.utilization)}% · win rate {num(x.scenario.winRate)}% · fees ×{x.scenario.feeFactor}</td>
                  <td className="n">{sarM(x.totals.revenue, 1)}</td>
                  <td className={`n ${x.totals.profit < 0 ? "neg" : "pos"}`}>{sarM(x.totals.profit, 1)}</td>
                  <td className="n">{pct(x.totals.margin)}</td>
                  <td className="n">{sarM(x.totals.peakFunding, 2)}</td>
                  <td className="n">{x.totals.paybackYear ?? "Beyond plan"}</td>
                  <td className="n">{x.totals.hires2030}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid g2" style={{ marginTop: 18 }}>
        <Card title="Study cost envelope (section 8)">
          <div className="table-wrap">
            <table>
              <thead><tr><th>Cost item</th><th className="n">Indicative estimate</th></tr></thead>
              <tbody>
                <tr><td>One-time setup / launch</td><td className="n">{sar(st.setupLow)} – {sar(st.setupHigh)}</td></tr>
                <tr><td>Annual people cost incl. employer overhead</td><td className="n">{sarM(cb.peopleLow)} – {sarM(cb.peopleHigh)}</td></tr>
                <tr><td>Other annual operating expenses</td><td className="n">{sar(st.otherOpexLow)} – {sar(st.otherOpexHigh)}</td></tr>
                <tr className="total"><td>Total annual operating cost</td><td className="n">{sarM(cb.opexLow)} – {sarM(cb.opexHigh)}</td></tr>
              </tbody>
            </table>
          </div>
          <Note>The study&apos;s envelope covers the initial team only. The P&L above adds the people needed to deliver the revenue targets.</Note>
        </Card>
        <Card title="How to read these numbers">
          <ul className="clean">
            <li><b>Break-even revenue</b> = fixed costs ÷ (1 − variable cost ratio), where variable costs are subcontracting, travel/bids and corporate allocation.</li>
            <li><b>Peak funding need</b> = the lowest point of cumulative cash, including setup and money tied up in receivables.</li>
            <li><b>ROI on cost</b> = cumulative operating profit ÷ cumulative total cost over the plan.</li>
            <li>All inputs are editable in <a href="/settings">Settings</a>; every page recalculates instantly.</li>
          </ul>
        </Card>
      </div>
    </>
  );
}
