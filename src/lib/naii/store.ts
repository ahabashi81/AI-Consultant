import "server-only";
import { db } from "@/lib/db";
import type { Answer, AnswerMap } from "./scoring";

export type Assessment = { id: number; entity: string; title: string; cycle: string; status: string; createdAt: string; updatedAt: string };
export const STATUS: Record<string, string> = { DRAFT: "مسودة", IN_REVIEW: "قيد المراجعة", APPROVED: "معتمد" };

export const listAssessments = () =>
  db().prepare("SELECT a.*, (SELECT COUNT(*) FROM naiiAnswer n WHERE n.assessmentId = a.id AND n.score IS NOT NULL) AS answered FROM naiiAssessment a ORDER BY a.updatedAt DESC, a.id DESC").all() as (Assessment & { answered: number })[];

export const getAssessment = (id: number) => db().prepare("SELECT * FROM naiiAssessment WHERE id = ?").get(id) as Assessment | undefined;

export function loadAnswers(id: number): AnswerMap {
  const rows = db().prepare("SELECT * FROM naiiAnswer WHERE assessmentId = ?").all(id) as (Answer & { questionCode: string })[];
  return new Map(rows.map((r) => [r.questionCode, { score: r.score, currentState: r.currentState, owner: r.owner, evidence: r.evidence, updatedAt: r.updatedAt }]));
}

export function createAssessment(entity: string, title: string, cycle: string) {
  const r = db().prepare("INSERT INTO naiiAssessment (entity, title, cycle) VALUES (?, ?, ?)").run(entity, title, cycle);
  return Number(r.lastInsertRowid);
}

export function saveAnswers(id: number, rows: { code: string; score: number | null; currentState: string; owner: string; evidence: string }[]) {
  const d = db();
  const up = d.prepare(`INSERT INTO naiiAnswer (assessmentId, questionCode, score, currentState, owner, evidence, updatedAt)
    VALUES (?, ?, ?, ?, ?, ?, datetime('now'))
    ON CONFLICT(assessmentId, questionCode) DO UPDATE SET score = excluded.score, currentState = excluded.currentState,
      owner = excluded.owner, evidence = excluded.evidence, updatedAt = excluded.updatedAt`);
  d.exec("BEGIN");
  try {
    for (const r of rows) up.run(id, r.code, r.score, r.currentState, r.owner, r.evidence);
    d.prepare("UPDATE naiiAssessment SET updatedAt = datetime('now') WHERE id = ?").run(id);
    d.exec("COMMIT");
  } catch (e) { d.exec("ROLLBACK"); throw e; }
}

export const updateAssessment = (id: number, entity: string, cycle: string) =>
  db().prepare("UPDATE naiiAssessment SET entity = ?, cycle = ?, updatedAt = datetime('now') WHERE id = ?").run(entity, cycle, id);

export const setStatus = (id: number, status: string) =>
  db().prepare("UPDATE naiiAssessment SET status = ?, updatedAt = datetime('now') WHERE id = ?").run(STATUS[status] ? status : "DRAFT", id);

export function deleteAssessment(id: number) {
  db().prepare("DELETE FROM naiiAnswer WHERE assessmentId = ?").run(id);
  db().prepare("DELETE FROM naiiAssessment WHERE id = ?").run(id);
}

export const entityNames = () => (db().prepare("SELECT name FROM entity ORDER BY sort, rowid").all() as { name: string }[]).map((r) => r.name);
