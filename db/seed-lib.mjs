// Shared by `npm run db:reset`, first start-up, and the "Reset" button in Settings.
import * as d from "./defaults.mjs";
import * as e from "./entities.mjs";
import { entitiesExtra } from "./entities-extra.mjs";
import * as s2 from "./study-defaults.mjs";

const PRIORITY_SOURCE = "Nabeh priority list (Saudi_AI_Target_Entities_Directory_2026.xlsx)";
const allEntities = [...e.entities.map((r) => ({ ...r, source: PRIORITY_SOURCE, sourceUrl: "" })), ...entitiesExtra];

const ALL_SETTINGS = [...d.settings, ...s2.settings];
const TABLES = {
  setting: ALL_SETTINGS, segment: d.segments, role: d.roles, service: d.services, yearPlan: d.yearPlans,
  scenario: d.scenarios, risk: d.risks, kpi: d.kpis, competitor: d.competitors, offering: d.offerings,
  entityStat: e.entityStats, samCore: e.samCore, entity: allEntities, sectorSpend: d.sectorSpend,
  s2Market: s2.s2Market, s2Package: s2.s2Package, s2Team: s2.s2Team, s2Swot: s2.s2Swot,
};
const SORTED = new Set(["setting", "segment", "role", "service", "scenario", "risk", "kpi", "competitor", "offering", "entityStat", "samCore", "entity", "sectorSpend", "s2Market", "s2Package", "s2Team", "s2Swot"]);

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
  // Benchmark markets added in later versions
  const mk = new Set(db.prepare(`SELECT key FROM s2Market`).all().map((r) => r.key));
  const start = db.prepare(`SELECT COALESCE(MAX(sort), 0) AS m FROM s2Market`).get().m + 1;
  // Dec 14: IDC + Credence added and all five benchmarks feed the AI consulting market (Anas); runs once, when IDC is first added.
  if (mk.size && !mk.has("idc")) db.exec(`UPDATE s2Market SET inTam = 1`);
  s2.s2Market.filter((r) => !mk.has(r.key)).forEach((r, i) => {
    const row = { ...r, sort: start + i }; const cols = Object.keys(row);
    db.prepare(`INSERT INTO s2Market (${cols.map((c) => `"${c}"`).join(",")}) VALUES (${cols.map(() => "?").join(",")})`).run(...cols.map((c) => val(row[c])));
  });
  db.prepare(`DELETE FROM setting WHERE key = 's2ConsultingShare'`).run();
  db.prepare(`UPDATE s2Swot SET chip = '4.4 → 4.9B' WHERE chip = '0.9 → 2.3B'`).run();
  // Dec 14: logical market study (Anas approved). Runs once, when the consulting-market setting is first added.
  const hasKey = (k) => !!db.prepare(`SELECT 1 FROM setting WHERE key = ?`).get(k);
  if (hasKey("s2Share2027") && !hasKey("s2ConsMarket2024")) {
    const setv = db.prepare(`UPDATE setting SET value = ? WHERE key = ?`);
    for (const [k, v] of [["s2Share2027", 7], ["s2Share2028", 9], ["s2Share2029", 12], ["s2Share2030", 15], ["s2SamEntities", 488], ["s2Som27Deals", 14], ["s2Som30Deals", 45]]) setv.run(v, k);
    db.exec(`DELETE FROM setting WHERE key IN ('s2Share2026', 's2Sam27', 's2Som27')`);
    db.prepare(`UPDATE s2Swot SET chip = '1.6 → 4.2B' WHERE chip IN ('4.4 → 4.9B', '0.9 → 2.3B')`).run();
    db.prepare(`UPDATE s2Swot SET chip = '3.5%' WHERE chip = '0.7%'`).run();
    const labels = Object.fromEntries(s2.settings.map((r, i) => [r.key, { label: r.label, unit: r.unit, note: r.note, sort: 1000 + i }]));
    const upd = db.prepare(`UPDATE setting SET label = ?, unit = ?, note = ? WHERE key = ?`);
    for (const [k, r] of Object.entries(labels)) upd.run(r.label, r.unit, r.note, k);
  }
  // Dec 14 night: TAM now from Credence software consulting × AI share; TAM 2030 ≈ 2.2B
  db.prepare(`UPDATE s2Swot SET chip = '1.6 → 2.2B' WHERE chip = '1.6 → 4.2B'`).run();
  // Dec 15 (Anas): SAM 1 engagement per buyer, price SAR 250K for SAM and SOM. Runs once, before s2OurPriceK exists.
  if (hasKey("s2EngPerBuyer2027") && !hasKey("s2OurPriceK")) {
    const setv = db.prepare(`UPDATE setting SET value = ? WHERE key = ?`);
    for (const [k, v] of [["s2EngPerBuyer2027", 1], ["s2MarketPrice2027", 250], ["s2MarketPrice2030", 275]]) setv.run(v, k);
  }
  // Dec 15 (Anas): simplified SWOT, 3 short points per quadrant. Replaces the old rows once.
  if (db.prepare(`SELECT 1 FROM s2Swot WHERE text = 'existing Nabeh clients to sell AI consulting into'`).get()) {
    db.exec(`DELETE FROM s2Swot`);
    s2.s2Swot.forEach((r, i) => {
      const row = { ...r, sort: i }; const cols = Object.keys(row);
      db.prepare(`INSERT INTO s2Swot (${cols.map((c) => `"${c}"`).join(",")}) VALUES (${cols.map(() => "?").join(",")})`).run(...cols.map((c) => val(row[c])));
    });
  }
  // Dec 15 (Anas): threats replaced with Credence-sourced ones.
  if (db.prepare(`SELECT 1 FROM s2Swot WHERE text IN ('government consulting spend freeze', 'Accenture is HUMAIN''s AI partner (May 2026)')`).get()) {
    db.exec(`DELETE FROM s2Swot WHERE quadrant = 'T'`);
    s2.s2Swot.filter((r) => r.quadrant === "T").forEach((r, i) => {
      const row = { ...r, sort: 100 + i }; const cols = Object.keys(row);
      db.prepare(`INSERT INTO s2Swot (${cols.map((c) => `"${c}"`).join(",")}) VALUES (${cols.map(() => "?").join(",")})`).run(...cols.map((c) => val(row[c])));
    });
  }
  db.prepare(`UPDATE s2Swot SET chip = '1 lead', text = 'one full-time consultant; experts part-time' WHERE chip = '1 FTE' AND text = 'small core team; key experts not in-house'`).run();
  // Settings added in later versions
  const has = new Set(db.prepare(`SELECT key FROM setting`).all().map((r) => r.key));
  const missing = ALL_SETTINGS.map((r, i) => ({ ...r, sort: i })).filter((r) => !has.has(r.key));
  for (const r of missing) {
    const cols = Object.keys(r);
    db.prepare(`INSERT INTO setting (${cols.map((c) => `"${c}"`).join(",")}) VALUES (${cols.map(() => "?").join(",")})`).run(...cols.map((c) => r[c]));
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

/** Upgrades databases created by earlier versions. Safe to run on every start. */
export function migrate(db) {
  const hasCol = (table, col) => db.prepare(`PRAGMA table_info("${table}")`).all().some((c) => c.name === col);
  // Dec 14: choose which benchmarks feed the AI consulting market
  if (hasCol("s2Market", "key") && !hasCol("s2Market", "inTam")) {
    db.exec(`ALTER TABLE "s2Market" ADD COLUMN inTam INTEGER NOT NULL DEFAULT 0`);
    db.exec(`UPDATE "s2Market" SET inTam = 1 WHERE key IN ('imarc', 'mnm')`);
  }
  for (const [table, key, rows] of [["entityStat", "subcategory", e.entityStats], ["entity", "name", e.entities]]) {
    if (hasCol(table, "included")) continue;
    db.exec(`ALTER TABLE "${table}" ADD COLUMN included INTEGER NOT NULL DEFAULT 1`);
    const upd = db.prepare(`UPDATE "${table}" SET included = 0 WHERE "${key}" = ?`);
    for (const r of rows) if (r.included === false) upd.run(r[key]);
    if (table === "entityStat") db.exec(`UPDATE "entityStat" SET sector = 'Telecom' WHERE sector = 'Telecom & technology'`);
  }
  // Dec 2026: entity sources + the public-list entities toward the 705 (runs once, when the source column is added).
  if (hasCol("entity", "name") && !hasCol("entity", "source")) {
    db.exec(`ALTER TABLE "entity" ADD COLUMN source TEXT NOT NULL DEFAULT ''`);
    db.exec(`ALTER TABLE "entity" ADD COLUMN sourceUrl TEXT NOT NULL DEFAULT ''`);
    db.prepare(`UPDATE "entity" SET source = ? WHERE source = ''`).run(PRIORITY_SOURCE);
    const start = db.prepare(`SELECT COALESCE(MAX(sort), 0) AS m FROM "entity"`).get().m + 1;
    entitiesExtra.forEach((row, i) => {
      const r = { ...row, sort: start + i };
      const cols = Object.keys(r);
      db.prepare(`INSERT INTO "entity" (${cols.map((c) => `"${c}"`).join(",")}) VALUES (${cols.map(() => "?").join(",")})`).run(...cols.map((c) => val(r[c])));
    });
  }
}
