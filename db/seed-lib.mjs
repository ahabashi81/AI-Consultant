// Shared by `npm run db:reset`, first start-up, and the "Reset" button in Settings.
import * as d from "./defaults.mjs";

const TABLES = {
  setting: d.settings, segment: d.segments, role: d.roles, service: d.services, yearPlan: d.yearPlans,
  scenario: d.scenarios, risk: d.risks, kpi: d.kpis, competitor: d.competitors,
};
const SORTED = new Set(["setting", "segment", "role", "service", "scenario", "risk", "kpi", "competitor"]);

const val = (v) => (typeof v === "boolean" ? (v ? 1 : 0) : v);

/** Wipes every table and restores the study + planning defaults. `db` is a node:sqlite DatabaseSync. */
export function seedAll(db) {
  db.exec("BEGIN");
  try {
    for (const [table, rows] of Object.entries(TABLES)) {
      db.exec(`DELETE FROM "${table}"`);
      rows.forEach((row, i) => {
        const r = SORTED.has(table) ? { ...row, sort: i } : row;
        const cols = Object.keys(r);
        db.prepare(`INSERT INTO "${table}" (${cols.map((c) => `"${c}"`).join(",")}) VALUES (${cols.map(() => "?").join(",")})`).run(...cols.map((c) => val(r[c])));
      });
    }
    db.exec("COMMIT");
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
}
