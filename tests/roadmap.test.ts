import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { LIBRARY, DOMAINS, NAII_AXES, SECTORS, libFor } from "../src/lib/roadmap/library.ts";
import { DEFAULT_WEIGHTS, NEXT_YEAR, axisOf, buildItems, gapsOf, overall, scoreOf, suggest, summarize, type Axis, type Row } from "../src/lib/roadmap/model.ts";

const ax = (id: number, current: number | null, target: number | null, importance: number | null = 4, group = id): Axis => ({ id, group, name: { ar: "", en: "" }, color: "", current, target, importance });
const axes = [ax(1, 1.5, 3.5, 4.5), ax(2, 5 / 3, 3, 13 / 3), ax(3, 4 / 3, 3, 4), ax(4, 2, 3, 11 / 3), ax(5, 1, 3, 5), ax(6, 2.5, 3, 3), ax(7, 5 / 3, 10 / 3, 5)];
const gaps = gapsOf(axes);
const row = (key: string, o: Partial<Row> = {}): Row => ({ key, name: null, selected: 1, keep: null, impact: null, effort: null, data: null, risk: null, quarter: null, duration: null, cost: null, owner: null, kpi: null, ...o });
const build = (rows: Row[], picked = rows.length > 0, sector = "gov") => buildItems(sector, "maturity", gaps, rows, DEFAULT_WEIGHTS, picked);

test("NAII axes, pillars and domain names match the framework used by the NAII assessment", () => {
  const f = JSON.parse(readFileSync(new URL("../src/lib/naii/framework.json", import.meta.url), "utf8"));
  const pillars = [...new Set(f.domains.map((d: any) => d.pillar))];
  for (const d of f.domains) {
    const a = NAII_AXES.find((x) => x.domains.includes(d.code))!;
    assert.equal(a.name.ar, d.axis); assert.equal(DOMAINS[d.code].ar, d.name); assert.equal(a.pillar, pillars.indexOf(d.pillar) + 1);
  }
  assert.equal(NAII_AXES.flatMap((a) => a.domains).length, f.domains.length);
});

test("library: unique ids, prerequisites exist for every sector that sees the initiative, every gap has an initiative", () => {
  assert.equal(new Set(LIBRARY.map((x) => x.id)).size, LIBRARY.length);
  for (const s of SECTORS) {
    const lib = libFor(s.key), ids = new Set(lib.map((x) => x.id));
    for (const x of lib) for (const a of x.after) assert.ok(ids.has(a), `${s.key} ${x.id} -> ${a}`);
    for (const src of ["maturity", "naii"] as const) for (let k = 0; k <= 7; k++) assert.ok(lib.some((x) => axisOf(x, src) === k), `${s.key} ${src} ${k}`);
  }
  assert.ok(!libFor("bank").some((x) => x.id === 13)); // NAII evidence is for government only
});

test("gaps are ranked by gap x importance; missing and negative gaps are safe", () => {
  assert.deepEqual(gaps.map((g) => g.id), [5, 1, 7, 3, 2, 4, 6]);
  assert.deepEqual(gaps.map((g) => g.priority), ["high", "high", "high", "medium", "medium", "low", "low"]);
  const g = gapsOf([ax(1, 4, 3), ax(2, null, 3), ax(3, 1, 3, null)]);
  assert.deepEqual(g.map((x) => [x.id, x.gap, x.priority]), [[3, 2, "medium"], [1, 0, "none"], [2, null, "none"]]);
});

test("overall averages the groups, so NAII pillars weigh the same", () => {
  assert.equal(overall([ax(1, 1, 2, 3, 1), ax(2, 3, 4, 3, 1), ax(3, 4, 5, 3, 2)], "current"), 3);
  assert.equal(overall([ax(1, null, 3)], "target"), null);
});

test("score: weights are normalised and zero weights fall back to the defaults", () => {
  const x = { impact: 5, effort: 2, data: 5, risk: 1 };
  assert.ok(Math.abs(scoreOf(x, DEFAULT_WEIGHTS) - 4.75) < 1e-9);
  assert.ok(Math.abs(scoreOf(x, { impact: 4, ease: 2.5, data: 2, safety: 1.5 }) - 4.75) < 1e-9);
  assert.ok(Math.abs(scoreOf(x, { impact: 0, ease: 0, data: 0, safety: 0 }) - 4.75) < 1e-9);
});

test("the suggestion includes what it depends on, and its schedule respects it, for every sector", () => {
  for (const s of SECTORS) {
    const set = suggest(s.key, "maturity", gaps);
    for (const k of set) for (const a of LIBRARY.find((x) => `L${x.id}` === k)!.after) assert.ok(set.has(`L${a}`));
    const items = build([], false, s.key), plan = items.filter((x) => x.inPlan);
    for (const x of plan) {
      assert.deepEqual(x.late, []);
      assert.ok(x.quarter === NEXT_YEAR || x.quarter + x.duration - 1 <= 4);
    }
    for (const q of [1, 2, 3, 4]) assert.ok(plan.filter((x) => x.quarter === q).length <= 4);
    for (const x of plan) for (const k of x.after) assert.ok(plan.some((y) => y.key === k), `${s.key} ${x.key} needs ${k}`);
    assert.ok(plan.some((x) => x.useCase && x.quarter < NEXT_YEAR), s.key);
  }
});

test("what use cases wait for is not held back by its own low score", () => {
  const it = build([], false), q = (k: string) => it.find((x) => x.key === k)!.quarter;
  assert.equal(q("L10"), 1); assert.equal(q("L17"), 2); assert.equal(q("L19"), 3); assert.equal(q("L26"), 3);
});

test("a fixed quarter is kept, and starting before a prerequisite is flagged", () => {
  const it = build([row("L10", { quarter: 2 }), row("L17", { quarter: 1 }), row("L19")]);
  const by = (k: string) => it.find((x) => x.key === k)!;
  assert.equal(by("L10").quarter, 2); assert.equal(by("L17").quarter, 1);
  assert.deepEqual(by("L17").late, ["L10"]);
  assert.equal(by("L19").quarter, 2);
});

test("low score is postponed unless the user keeps it", () => {
  const low = { impact: 1, effort: 5, data: 1, risk: 5 };
  assert.equal(build([row("C1", { name: "x", ...low })]).at(-1)!.inPlan, false);
  assert.equal(build([row("C1", { name: "x", ...low, keep: 1 })]).at(-1)!.inPlan, true);
});

test("a low score does not postpone something others depend on, unless the user takes it out", () => {
  const by = (it: ReturnType<typeof build>) => it.find((x) => x.key === "L17")!;
  const rows = [row("L10"), row("L17", { impact: 1 }), row("L19")];
  assert.ok(by(build(rows)).score < 3); assert.equal(by(build(rows)).inPlan, true);
  assert.equal(by(build([rows[0], { ...rows[1], keep: 0 }, rows[2]])).inPlan, false);
  assert.equal(by(build(rows.slice(0, 2))).inPlan, false);
});

test("costs: spread over quarters, next year left out, missing costs counted", () => {
  const s = summarize(build([row("L10", { cost: 100 }), row("L14", { cost: 400, quarter: 1 }), row("L1"), row("L5", { cost: 50, quarter: 5 })]));
  assert.equal(s.total, 500); assert.deepEqual(s.perQuarter, [300, 200, 0, 0]);
  assert.equal(s.noCost, 1); assert.equal(s.nextYear.length, 1);
});
