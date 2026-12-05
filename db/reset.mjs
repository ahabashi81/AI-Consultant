// npm run db:reset — recreate the database with the study defaults.
import { DatabaseSync } from "node:sqlite";
import { readFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { seedAll } from "./seed-lib.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const file = resolve(process.env.DATABASE_FILE || resolve(here, "..", "data", "nabeh.db"));
mkdirSync(dirname(file), { recursive: true });
const db = new DatabaseSync(file);
db.exec(readFileSync(resolve(here, "schema.sql"), "utf8"));
seedAll(db);
db.close();
console.log(`Database reset with study defaults: ${file}`);
