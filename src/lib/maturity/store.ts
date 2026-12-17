import "server-only";
import { db } from "@/lib/db";
import type { Ans } from "./model";

export type MAssessment = { id: number; entity: string; cycle: string; createdAt: string; updatedAt: string };
export const listM = () => db().prepare("SELECT * FROM maturityAssessment ORDER BY updatedAt DESC, id DESC").all() as MAssessment[];
export const getM = (id: number) => db().prepare("SELECT * FROM maturityAssessment WHERE id = ?").get(id) as MAssessment | undefined;
export function loadM(id: number) {
  const rows = db().prepare("SELECT * FROM maturityAnswer WHERE assessmentId = ?").all(id) as (Ans & { code: string })[];
  return new Map(rows.map((x) => [x.code, { current: x.current, target: x.target, importance: x.importance }]));
}
export const createM = (entity: string, cycle: string) => Number(db().prepare("INSERT INTO maturityAssessment (entity, cycle) VALUES (?, ?)").run(entity, cycle).lastInsertRowid);
export function saveM(id: number, rows: ({ code: string } & Ans)[]) {
  const d = db();
  const up = d.prepare(`INSERT INTO maturityAnswer (assessmentId, code, current, target, importance, updatedAt) VALUES (?, ?, ?, ?, ?, datetime('now'))
    ON CONFLICT(assessmentId, code) DO UPDATE SET current = excluded.current, target = excluded.target, importance = excluded.importance, updatedAt = excluded.updatedAt`);
  d.exec("BEGIN");
  try {
    for (const x of rows) up.run(id, x.code, x.current, x.target, x.importance);
    d.prepare("UPDATE maturityAssessment SET updatedAt = datetime('now') WHERE id = ?").run(id);
    d.exec("COMMIT");
  } catch (e) { d.exec("ROLLBACK"); throw e; }
}
