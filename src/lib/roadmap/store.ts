import "server-only";
import { db, transaction } from "@/lib/db";
import { CAPS, computeMaturity } from "@/lib/maturity/model";
import { getM, listM, loadM } from "@/lib/maturity/store";
import { compute } from "@/lib/naii/scoring";
import { getAssessment, listAssessments, loadAnswers } from "@/lib/naii/store";
import { NAII_AXES } from "./library";
import { DEFAULT_WEIGHTS, buildItems, gapsOf, type Axis, type Row, type Source, type Weights } from "./model";

export type Roadmap = {
  id: number; entity: string; sector: string; year: number; budget: number | null; goals: string; otherGoal: string;
  source: Source; sourceId: number | null; weights: string | null; picked: number; createdAt: string; updatedAt: string;
};
export type Profile = Pick<Roadmap, "entity" | "sector" | "year" | "budget" | "goals" | "otherGoal" | "source" | "sourceId">;

export const listR = () => db().prepare("SELECT * FROM roadmap ORDER BY updatedAt DESC, id DESC").all() as Roadmap[];
export const getR = (id: number) => db().prepare("SELECT * FROM roadmap WHERE id = ?").get(id) as Roadmap | undefined;
const touch = (id: number) => db().prepare("UPDATE roadmap SET updatedAt = datetime('now') WHERE id = ?").run(id);

export const createR = (p: Profile) =>
  Number(db().prepare("INSERT INTO roadmap (entity, sector, year, budget, goals, otherGoal, source, sourceId) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
    .run(p.entity, p.sector, p.year, p.budget, p.goals, p.otherGoal, p.source, p.sourceId).lastInsertRowid);
export const updateR = (id: number, p: Profile) =>
  db().prepare("UPDATE roadmap SET entity=?, sector=?, year=?, budget=?, goals=?, otherGoal=?, source=?, sourceId=?, updatedAt=datetime('now') WHERE id=?")
    .run(p.entity, p.sector, p.year, p.budget, p.goals, p.otherGoal, p.source, p.sourceId, id);
export const deleteR = (id: number) => transaction(() => {
  for (const t of ["roadmapItem", "roadmapGap"]) db().prepare(`DELETE FROM ${t} WHERE roadmapId = ?`).run(id);
  db().prepare("DELETE FROM roadmap WHERE id = ?").run(id);
});

/** Assessments the user can start from. */
export const sources = () => ({
  maturity: listM().map((x) => { const r = computeMaturity(loadM(x.id)); return { id: x.id, entity: x.entity, cycle: x.cycle, answered: r.answered, total: r.total }; }),
  naii: listAssessments().map((x) => ({ id: x.id, entity: x.entity, cycle: x.cycle, answered: x.answered, total: compute(new Map()).total })),
});

type GapRow = { axis: number; current: number | null; target: number | null; importance: number | null };
/** The gaps come live from the chosen assessment, so a later edit there shows here too. */
export function axesFor(r: Roadmap): { axes: Axis[]; missing: boolean } {
  const typed = new Map((db().prepare("SELECT axis, current, target, importance FROM roadmapGap WHERE roadmapId = ? AND source = ?").all(r.id, r.source) as GapRow[]).map((x) => [x.axis, x]));
  if (r.source === "naii") {
    const a = r.sourceId ? getAssessment(r.sourceId) : undefined, res = compute(a ? loadAnswers(a.id) : new Map());
    return { missing: !a, axes: NAII_AXES.map((x) => {
      const pct = res.axes.find((y) => y.name === x.name.ar)?.pct ?? null, t = typed.get(x.id);
      return { id: x.id, group: x.pillar, name: x.name, color: x.color, current: pct === null ? null : pct / 20, target: t?.target ?? null, importance: t?.importance ?? null };
    }) };
  }
  if (r.source === "maturity") {
    const m = r.sourceId ? getM(r.sourceId) : undefined, ans = m ? loadM(m.id) : new Map(), res = computeMaturity(ans);
    return { missing: !m, axes: res.caps.map(({ cap, current, target }) => {
      const imp = cap.activities.map((x) => ans.get(x.code)?.importance).filter((v): v is number => v != null);
      return { id: cap.id, group: cap.id, name: cap.name, color: cap.color, current, target, importance: imp.length ? imp.reduce((s, v) => s + v, 0) / imp.length : null };
    }) };
  }
  return { missing: false, axes: CAPS.map((c) => { const t = typed.get(c.id); return { id: c.id, group: c.id, name: c.name, color: c.color, current: t?.current ?? null, target: t?.target ?? null, importance: t?.importance ?? null }; }) };
}
export function saveGaps(r: Roadmap, rows: GapRow[]) {
  const up = db().prepare("INSERT INTO roadmapGap (roadmapId, source, axis, current, target, importance) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(roadmapId, source, axis) DO UPDATE SET current=excluded.current, target=excluded.target, importance=excluded.importance");
  transaction(() => { for (const x of rows) up.run(r.id, r.source, x.axis, x.current, x.target, x.importance); touch(r.id); });
}

export const weightsOf = (r: Roadmap): Weights => (r.weights ? { ...DEFAULT_WEIGHTS, ...JSON.parse(r.weights) } : DEFAULT_WEIGHTS);
export const loadRows = (id: number) => db().prepare("SELECT * FROM roadmapItem WHERE roadmapId = ? ORDER BY rowid").all(id) as (Row & { roadmapId: number })[];
export function saveItems(r: Roadmap, rows: Row[], extra: { weights?: Weights; removed?: string } = {}) {
  const up = db().prepare(`INSERT INTO roadmapItem (roadmapId, key, name, selected, keep, impact, effort, data, risk, quarter, duration, cost, owner, kpi) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)
    ON CONFLICT(roadmapId, key) DO UPDATE SET name=excluded.name, selected=excluded.selected, keep=excluded.keep, impact=excluded.impact, effort=excluded.effort, data=excluded.data, risk=excluded.risk,
      quarter=excluded.quarter, duration=excluded.duration, cost=excluded.cost, owner=excluded.owner, kpi=excluded.kpi`);
  transaction(() => {
    for (const x of rows) up.run(r.id, x.key, x.name, x.selected, x.keep, x.impact, x.effort, x.data, x.risk, x.quarter, x.duration, x.cost, x.owner, x.kpi);
    if (extra.removed) db().prepare("DELETE FROM roadmapItem WHERE roadmapId = ? AND key = ?").run(r.id, extra.removed);
    if (extra.weights) db().prepare("UPDATE roadmap SET weights = ? WHERE id = ?").run(JSON.stringify(extra.weights), r.id);
    db().prepare("UPDATE roadmap SET picked = 1 WHERE id = ?").run(r.id);
    touch(r.id);
  });
}

export function loadAll(r: Roadmap) {
  const { axes, missing } = axesFor(r), gaps = gapsOf(axes), rows = loadRows(r.id), weights = weightsOf(r);
  return { axes, missing, gaps, rows, weights, items: buildItems(r.sector, r.source, gaps, rows, weights, r.picked === 1) };
}
