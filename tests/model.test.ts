import { test } from "node:test";
import assert from "node:assert/strict";
import * as d from "../db/defaults.mjs";
import { market, costBasis, project, funnel, costCurve, serviceEconomics } from "../src/lib/model.ts";

const withIds = (rows: any[]) => rows.map((r, i) => ({ id: i + 1, ...r }));
const inputs: any = {
  settings: Object.fromEntries(d.settings.map((x: any) => [x.key, x.value])),
  segments: withIds(d.segments), roles: withIds(d.roles), services: withIds(d.services),
  years: d.yearPlans, scenarios: withIds(d.scenarios),
};
const base = inputs.scenarios.find((x: any) => x.key === "base");

test("market sizing matches the study", () => {
  const m = market(inputs);
  assert.equal(m.tam, 283_750_000);
  assert.equal(m.sam, 105_000_000);
  assert.equal(m.som, 10_500_000);
  assert.equal(m.selectedAccounts, 2000);
  assert.equal(m.fullUniverse, 2450);
});

test("people cost matches the study", () => {
  const c = costBasis(inputs);
  assert.equal(c.salaryAnnual, 1_296_000);
  assert.equal(c.salaryMonthly, 108_000);
  assert.equal(Math.round(c.overheadLow), 155_520);
  assert.equal(Math.round(c.overheadHigh), 194_400);
  assert.ok(c.opexLow > 1.64e6 && c.opexLow < 1.66e6);
  assert.ok(c.opexHigh > 1.83e6 && c.opexHigh < 1.85e6);
});

test("projection is internally consistent", () => {
  const p = project(inputs, base);
  assert.equal(p.rows.length, 4);
  assert.equal(p.rows[3].revenue, 10_500_000);
  for (const r of p.rows) {
    const sum = r.costCorePeople + r.costNewHires + r.costSupport + r.costCorporate + r.costSubcontract + r.costOtherFixed + r.costVariable + r.costSetup;
    assert.ok(Math.abs(sum - r.totalCost) < 1e-6);
    assert.ok(Math.abs(r.revenue - r.totalCost - r.operatingProfit) < 1e-6);
  }
  assert.ok(p.rows[3].newHires >= p.rows[0].newHires);
  console.log(JSON.stringify(p.totals), p.rows.map((r) => [r.year, Math.round(r.revenue), Math.round(r.totalCost), Math.round(r.operatingProfit), r.newHires, r.engagements.toFixed(1), Math.round(r.cumulativeCash), Math.round(r.breakEvenRevenue)]));
  for (const sc of inputs.scenarios) console.log(sc.key, JSON.stringify(project(inputs, sc).totals));
});

test("funnel, cost curve and services", () => {
  const f = funnel(inputs, base);
  assert.equal(f.stages[0].value, 227);
  const cc = costCurve(inputs, base, 0);
  assert.ok(cc.breakEven > 0);
  console.log("funnel", f.wins.toFixed(1), f.needed.toFixed(1), "BE", Math.round(cc.breakEven), "avgDeal", Math.round(serviceEconomics(inputs).avgDeal));
});
