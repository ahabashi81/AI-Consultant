// AI Roadmap Builder: gaps -> initiatives -> priorities -> quarters. Pure functions, no database access.
import { DOMAINS, NAII_AXES, libFor, type Lang, type LibItem, type Txt } from "./library.ts";

export const STEPS = ["profile", "gaps", "initiatives", "priorities", "plan", "report"] as const;
export type Step = (typeof STEPS)[number];
export type Source = "maturity" | "naii" | "manual";
export type Weights = { impact: number; ease: number; data: number; safety: number };
export const DEFAULT_WEIGHTS: Weights = { impact: 40, ease: 25, data: 20, safety: 15 };
export const MIN_SCORE = 3; // below this the initiative is postponed unless the user keeps it
export const MAX_STARTS = 4; // the suggestion starts at most this many initiatives in one quarter
export const NEXT_YEAR = 5; // quarter number meaning "after this year"

/** group: values are averaged inside a group first, then across groups (NAII averages its three pillars). */
export type Axis = { id: number; group: number; name: Txt; color: string; current: number | null; target: number | null; importance: number | null };
export type Priority = "high" | "medium" | "low" | "none";
export type Gap = Axis & { gap: number | null; weight: number | null; priority: Priority };

export function gapsOf(axes: Axis[]): Gap[] {
  return axes.map((a) => {
    if (a.current === null || a.target === null) return { ...a, gap: null, weight: null, priority: "none" as Priority };
    const gap = Math.max(0, a.target - a.current);
    const weight = gap * (a.importance ?? 3); // importance not given = middle of the scale
    const w = weight + 1e-9;
    return { ...a, gap, weight, priority: (gap === 0 ? "none" : w >= 8 ? "high" : w >= 5 ? "medium" : "low") as Priority };
  }).sort((a, b) => (b.weight ?? -1) - (a.weight ?? -1) || a.id - b.id);
}

const mean = (xs: number[]) => (xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : null);
export function overall(axes: Axis[], k: "current" | "target"): number | null {
  const rows = axes.filter((a) => a[k] !== null && a.current !== null);
  const groups = [...new Set(rows.map((a) => a.group))];
  return mean(groups.map((g) => mean(rows.filter((a) => a.group === g).map((a) => a[k] as number)) as number));
}

/** What the user saved for one initiative. null = use the suggestion. Key: "L10" for the library, "C3" for one the user added. */
export type Row = {
  key: string; name: string | null; selected: number; keep: number | null;
  impact: number | null; effort: number | null; data: number | null; risk: number | null;
  quarter: number | null; duration: number | null; cost: number | null; owner: string | null; kpi: string | null;
};
export type Item = {
  key: string; no: number; custom: boolean; axis: number; useCase: boolean; name: Txt; domain: Txt | null; owner: Txt; kpi: Txt;
  selected: boolean; impact: number; effort: number; data: number; risk: number; score: number; inPlan: boolean; autoPlan: boolean; needed: boolean;
  duration: number; cost: number | null; after: string[]; quarter: number; autoQuarter: boolean; late: string[];
};

/** Which gap an initiative closes: the maturity capability, or the NAII axis that holds its domain. 0 = use case. */
export const axisOf = (x: LibItem, source: Source) =>
  x.cap === 0 ? 0 : source === "naii" ? NAII_AXES.find((a) => a.domains.includes(x.domain))!.id : x.cap;

/** First suggestion: 2 initiatives for a high gap, 1 for a medium one, 3 use cases, plus whatever they depend on. */
export function suggest(sector: string, source: Source, gaps: Gap[]): Set<string> {
  const lib = libFor(sector), out = new Set<number>();
  for (const g of gaps) {
    const n = g.priority === "high" ? 2 : g.priority === "medium" ? 1 : 0;
    lib.filter((x) => axisOf(x, source) === g.id).slice(0, n).forEach((x) => out.add(x.id));
  }
  const uses = lib.filter((x) => x.cap === 0), own = uses.filter((x) => x.sectors);
  [...own.slice(0, 1), ...uses.filter((x) => !x.sectors)].slice(0, 3).forEach((x) => out.add(x.id));
  const need = (id: number) => { out.add(id); lib.find((x) => x.id === id)?.after.forEach(need); };
  [...out].forEach(need);
  return new Set([...out].map((id) => `L${id}`));
}

const clamp = (v: number) => Math.min(5, Math.max(1, v));
export function scoreOf(x: { impact: number; effort: number; data: number; risk: number }, w: Weights) {
  const sum = w.impact + w.ease + w.data + w.safety;
  const W = sum > 0 ? w : DEFAULT_WEIGHTS, s = sum > 0 ? sum : 100;
  return (W.impact * x.impact + W.ease * (6 - x.effort) + W.data * x.data + W.safety * (6 - x.risk)) / s;
}

const same = (s: string): Txt => ({ ar: s, en: s });

export function buildItems(sector: string, source: Source, gaps: Gap[], rows: Row[], weights: Weights, picked: boolean): Item[] {
  const byKey = new Map(rows.map((r) => [r.key, r])), sug = picked ? null : suggest(sector, source, gaps);
  const make = (key: string, r: Row | undefined, b: Pick<Item, "custom" | "axis" | "useCase" | "name" | "domain" | "owner" | "kpi" | "after"> & { scores: number[]; dur: number }): Item => {
    const impact = r?.impact ?? b.scores[0], effort = r?.effort ?? b.scores[1], data = r?.data ?? b.scores[2], risk = r?.risk ?? b.scores[3];
    const score = scoreOf({ impact, effort, data, risk }, weights), autoPlan = score >= MIN_SCORE - 1e-9;
    const selected = b.custom ? r!.selected === 1 : sug ? sug.has(key) : r?.selected === 1;
    return {
      key, no: 0, custom: b.custom, axis: b.axis, useCase: b.useCase, name: b.name, domain: b.domain, after: b.after,
      owner: r?.owner != null ? same(r.owner) : b.owner, kpi: r?.kpi != null ? same(r.kpi) : b.kpi,
      selected, impact, effort, data, risk, score, autoPlan, inPlan: selected && (r?.keep == null ? autoPlan : r.keep === 1),
      duration: r?.duration ?? b.dur, cost: r?.cost ?? null, needed: false, quarter: r?.quarter ?? 0, autoQuarter: r?.quarter == null, late: [],
    };
  };
  const items = libFor(sector).map((x) => {
    const axis = axisOf(x, source), p = gaps.find((g) => g.id === axis)?.priority;
    // The suggested impact follows the gap: one point up for a high-priority gap, one down for a low one.
    const impact = clamp(x.scores[0] + (p === "high" ? 1 : p === "low" ? -1 : 0));
    return make(`L${x.id}`, byKey.get(`L${x.id}`), { custom: false, axis, useCase: x.cap === 0, name: x.name, domain: DOMAINS[x.domain], owner: x.owner, kpi: x.kpi, after: x.after.map((a) => `L${a}`), scores: [impact, ...x.scores.slice(1)], dur: x.dur });
  });
  for (const r of rows) if (r.key.startsWith("C"))
    items.push(make(r.key, r, { custom: true, axis: 0, useCase: true, name: same(r.name ?? ""), domain: null, owner: same(""), kpi: same(""), after: ["L17"], scores: [3, 3, 3, 3], dur: 1 }));
  items.forEach((x, n) => { x.no = n + 1; });
  // A low score does not postpone something that a planned initiative depends on (unless the user took it out).
  const dropped = new Set(rows.filter((r) => r.keep === 0).map((r) => r.key));
  const visit = (x: Item) => x.after.forEach((k) => {
    const y = items.find((i) => i.key === k);
    if (!y || !y.selected || y.needed || dropped.has(k)) return;
    y.needed = true; y.autoPlan = true; y.inPlan = true; visit(y);
  });
  items.filter((x) => x.inPlan).forEach(visit);
  return schedule(items);
}

/** Fixed quarters stay where the user put them. The rest start after what they depend on, best score first,
 *  and what other initiatives wait for goes ahead of its own score so it does not hold them back. */
export function schedule(items: Item[]): Item[] {
  const plan = items.filter((x) => x.inPlan), byKey = new Map(plan.map((x) => [x.key, x]));
  const starts = [0, 0, 0, 0, 0, 0];
  const placed = new Set<string>();
  for (const x of plan) if (!x.autoQuarter) { placed.add(x.key); if (x.quarter < NEXT_YEAR) starts[x.quarter]++; }
  const end = (x: Item) => x.quarter + x.duration;
  const waiting = (x: Item, seen = new Set<Item>()): Set<Item> => { for (const y of plan) if (y.after.includes(x.key) && !seen.has(y)) { seen.add(y); waiting(y, seen); } return seen; };
  const rank = new Map(plan.map((x) => { const w = [...waiting(x)]; return [x, Math.max(x.score, ...w.map((y) => y.score)) + w.length / 4]; }));
  const todo = plan.filter((x) => x.autoQuarter).sort((a, b) => rank.get(b)! - rank.get(a)! || a.no - b.no);
  while (todo.length) {
    const n = todo.findIndex((x) => x.after.every((k) => !byKey.has(k) || placed.has(k)));
    const x = todo.splice(Math.max(0, n), 1)[0]; // the library has no cycles; max() only guards against an endless loop
    let q = Math.max(1, ...x.after.map((k) => byKey.get(k)).filter((y): y is Item => !!y && placed.has(y.key)).map(end));
    while (q < NEXT_YEAR && starts[q] >= MAX_STARTS) q++;
    if (q + x.duration - 1 > 4) q = NEXT_YEAR; // does not finish inside the year
    x.quarter = q;
    if (q < NEXT_YEAR) starts[q]++;
    placed.add(x.key);
  }
  for (const x of plan) x.late = x.quarter >= NEXT_YEAR ? [] : x.after.filter((k) => { const y = byKey.get(k); return y && end(y) > x.quarter; });
  return items;
}

export type Lane = "base" | "tech" | "use";
/** Data and technology axes: 6, 7 in the maturity model; 3, 4 in NAII. Application-operation (NAII 6) is technology too. */
export const laneOf = (x: Item, source: Source): Lane => (x.useCase ? "use" : (source === "naii" ? [3, 4, 6] : [6, 7]).includes(x.axis) ? "tech" : "base");

export type PlanSummary = { plan: Item[]; thisYear: Item[]; nextYear: Item[]; total: number; perQuarter: number[]; noCost: number };
export function summarize(items: Item[]): PlanSummary {
  const plan = items.filter((x) => x.inPlan).sort((a, b) => a.quarter - b.quarter || a.no - b.no);
  const thisYear = plan.filter((x) => x.quarter < NEXT_YEAR), nextYear = plan.filter((x) => x.quarter >= NEXT_YEAR);
  // Cost is spread evenly over the quarters the initiative runs in. A part that runs past Q4 is not in the year's quarters.
  const perQuarter = [1, 2, 3, 4].map((q) => thisYear.reduce((s, x) => s + (q >= x.quarter && q < x.quarter + x.duration ? (x.cost ?? 0) / x.duration : 0), 0));
  return { plan, thisYear, nextYear, perQuarter, total: thisYear.reduce((s, x) => s + (x.cost ?? 0), 0), noCost: thisYear.filter((x) => x.cost === null).length };
}

export const f1 = (v: number | null) => (v === null ? "—" : v.toFixed(1));
export const num = (v: number) => Math.round(v).toLocaleString("en-US");
export const money = (v: number, lang: Lang) => {
  const s = v >= 1e6 ? `${+(v / 1e6).toFixed(2)}` : v >= 1e3 ? `${+(v / 1e3).toFixed(1)}` : `${Math.round(v)}`;
  return lang === "ar" ? `${s}${v >= 1e6 ? " مليون" : v >= 1e3 ? " ألف" : ""}` : `${s}${v >= 1e6 ? "M" : v >= 1e3 ? "K" : ""}`;
};
