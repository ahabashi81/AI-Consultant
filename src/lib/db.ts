import "server-only";
import { DatabaseSync } from "node:sqlite";
import { readFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { seedAll, seedMissing, migrate } from "../../db/seed-lib.mjs";

// One SQLite file, created and seeded with the study defaults on first use.
const file = resolve(process.env.DATABASE_FILE || resolve(process.cwd(), "data", "nabeh.db"));

const g = globalThis as unknown as { nabehDb?: DatabaseSync };

function open(): DatabaseSync {
  const isNew = !existsSync(file);
  mkdirSync(dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all() as { name: string }[];
  if (tables.some((t) => t.name === "entity")) migrate(db); // add new columns before the schema runs
  db.exec(readFileSync(resolve(process.cwd(), "db", "schema.sql"), "utf8"));
  const count = db.prepare("SELECT COUNT(*) AS n FROM setting").get() as { n: number };
  if (isNew || count.n === 0) seedAll(db);
  else seedMissing(db);
  return db;
}

// In live-reload mode the connection outlives code changes, so tables added since it was opened are created here.
if (g.nabehDb) g.nabehDb.exec(readFileSync(resolve(process.cwd(), "db", "schema.sql"), "utf8"));

export const db = (): DatabaseSync => (g.nabehDb ??= open());

export const TABLES = ["setting", "segment", "role", "service", "yearPlan", "scenario", "risk", "kpi", "competitor", "offering", "entityStat", "samCore", "entity", "sectorSpend", "s2Market", "s2Package", "s2Team", "s2Swot"] as const;
export type Table = (typeof TABLES)[number];
const BOOL_COLS = new Set(["permanent", "isNabeh", "included", "inTam"]);

type Row = Record<string, unknown>;
const fromDb = (r: Row) => {
  const o: Row = { ...r };
  for (const k of Object.keys(o)) if (BOOL_COLS.has(k)) o[k] = Boolean(o[k]);
  return o;
};
const toDb = (v: unknown) => (typeof v === "boolean" ? (v ? 1 : 0) : v);
const q = (name: string) => `"${name.replace(/"/g, "")}"`;

export function all<T = Row>(table: Table): T[] {
  const order = table === "yearPlan" ? "year" : "sort, rowid";
  return (db().prepare(`SELECT * FROM ${q(table)} ORDER BY ${order}`).all() as Row[]).map(fromDb) as T[];
}

export function update(table: Table, idCol: string, id: string | number, data: Row) {
  const cols = Object.keys(data);
  if (!cols.length) return;
  db().prepare(`UPDATE ${q(table)} SET ${cols.map((c) => `${q(c)} = ?`).join(", ")} WHERE ${q(idCol)} = ?`)
    .run(...(cols.map((c) => toDb(data[c])) as never[]), id as never);
}

export function insert(table: Table, data: Row) {
  const cols = Object.keys(data);
  db().prepare(`INSERT INTO ${q(table)} (${cols.map(q).join(", ")}) VALUES (${cols.map(() => "?").join(", ")})`)
    .run(...(cols.map((c) => toDb(data[c])) as never[]));
}

export function remove(table: Table, idCol: string, id: string | number) {
  db().prepare(`DELETE FROM ${q(table)} WHERE ${q(idCol)} = ?`).run(id as never);
}

export function count(table: Table): number {
  return (db().prepare(`SELECT COUNT(*) AS n FROM ${q(table)}`).get() as { n: number }).n;
}

export function transaction(fn: () => void) {
  const d = db();
  d.exec("BEGIN");
  try { fn(); d.exec("COMMIT"); } catch (e) { d.exec("ROLLBACK"); throw e; }
}

export function resetToDefaults() {
  seedAll(db());
}
