// Shared by `npm run db:reset`, first start-up, and the "Reset" button in Settings.
import * as d from "./defaults.mjs";
import * as e from "./entities.mjs";

const TABLES = {
  setting: d.settings, segment: d.segments, role: d.roles, service: d.services, yearPlan: d.yearPlans,
  scenario: d.scenarios, risk: d.risks, kpi: d.kpis, competitor: d.competitors, offering: d.offerings,
  entityStat: e.entityStats, samCore: e.samCore, entity: e.entities,
};
const SORTED = new Set(["setting", "segment", "role", "service", "scenario", "risk", "kpi", "competitor", "offering", "entityStat", "samCore", "entity"]);

const val = (v) => (typeof v === "boolean" ? (v ? 1 : 0) : v);

function insertRows(db, table, rows) {
  rows.forEach((row, i) => {
    const r = SORTED.has(table) ? { ...row, sort: i } : row;
    const cols = Object.keys(r);
    db.prepare(`INSERT INTO "${table}" (${cols.map((c) => `"${c}"`).join(",")}) VALUES (${cols.map(() => "?").join(",")})`).run(...cols.map((c) => val(r[c])));
  });
}

/** Fills tables that are empty (e.g. tables added in a later version) without touching existing data. */
export function seedMissing(db) {
  for (const [table, rows] of Object.entries(TABLES)) {
    const n = db.prepare(`SELECT COUNT(*) AS n FROM "${table}"`).get().n;
    if (n === 0) insertRows(db, table, rows);
  }
}

/** Wipes every table and restores the study + planning defaults. `db` is a node:sqlite DatabaseSync. */
export function seedAll(db) {
  db.exec("BEGIN");
  try {
    for (const [table, rows] of Object.entries(TABLES)) {
      db.exec(`DELETE FROM "${table}"`);
      insertRows(db, table, rows);
    }
    db.exec("COMMIT");
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
}
