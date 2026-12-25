"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { GOALS, SECTORS } from "@/lib/roadmap/library";
import { STEPS, type Item, type Row, type Source, type Step } from "@/lib/roadmap/model";
import { createR, deleteR, getR, loadAll, saveGaps, saveItems, updateR, type Profile, type Roadmap } from "@/lib/roadmap/store";

const str = (f: FormData, k: string, max = 200) => String(f.get(k) ?? "").trim().slice(0, max);
const int = (f: FormData, k: string, min: number, max: number) => { const s = str(f, k), n = Number(s); return s !== "" && Number.isInteger(n) && n >= min && n <= max ? n : null; };
const money = (f: FormData, k: string) => { const s = str(f, k).replace(/[,\s]/g, ""), n = Number(s); return s !== "" && Number.isFinite(n) && n >= 0 ? n : null; };
const need = (id: number): Roadmap => getR(id) ?? redirect("/ai-roadmap");

/** go: "save" stays, "lang" switches language, or a step name. */
function leave(id: number, here: Step, f: FormData): never {
  const go = str(f, "go") || "save", ar = f.get("lang") === "ar";
  revalidatePath("/ai-roadmap", "layout");
  const step = (STEPS as readonly string[]).includes(go) ? go : here;
  const q = new URLSearchParams();
  if (go === "lang" ? !ar : ar) q.set("lang", "ar");
  if (step === here && go !== "lang") q.set("saved", "1");
  redirect(`/ai-roadmap/${id}/${step}${q.size ? `?${q}` : ""}`);
}

export async function saveProfile(id: number | null, f: FormData) {
  const sector = str(f, "sector"), [source, sid] = str(f, "source").split(":");
  const p: Profile = {
    entity: str(f, "entity"), sector: SECTORS.some((s) => s.key === sector) ? sector : "other", year: int(f, "year", 2024, 2050) ?? 2027, budget: money(f, "budget"),
    goals: JSON.stringify(f.getAll("goal").map(String).filter((g) => GOALS.some((x) => x.key === g))), otherGoal: str(f, "otherGoal"),
    source: (["maturity", "naii"].includes(source) && Number(sid) > 0 ? source : "manual") as Source, sourceId: Number(sid) > 0 ? Number(sid) : null,
  };
  if (!p.entity) redirect("/ai-roadmap/new");
  if (id === null) id = createR(p);
  else { need(id); updateR(id, p); }
  leave(id, "profile", f);
}

export async function saveGapsAction(id: number, f: FormData) {
  const r = need(id);
  if (r.source !== "maturity")
    saveGaps(r, [1, 2, 3, 4, 5, 6, 7].map((axis) => ({ axis, current: r.source === "manual" ? int(f, `cur_${axis}`, 0, 5) : null, target: int(f, `tgt_${axis}`, 1, 5), importance: int(f, `imp_${axis}`, 1, 5) })));
  leave(id, "gaps", f);
}

const blank = (x: Item): Row => ({ key: x.key, name: null, selected: x.selected ? 1 : 0, keep: null, impact: null, effort: null, data: null, risk: null, quarter: null, duration: null, cost: null, owner: null, kpi: null });
/** The saved row of every initiative, with the first suggestion turned into a real choice. */
function rowsOf(r: Roadmap) {
  const all = loadAll(r), byKey = new Map(all.rows.map((x) => [x.key, x]));
  return { ...all, rows: all.items.map((x): Row => { const o = byKey.get(x.key); return o ? { ...o, selected: x.selected ? 1 : 0 } : blank(x); }) };
}

export async function saveInitiatives(id: number, f: FormData) {
  const r = need(id), { rows } = rowsOf(r), go = str(f, "go");
  const pick = new Set(f.getAll("pick").map(String));
  for (const x of rows) x.selected = pick.has(x.key) ? 1 : 0;
  const name = str(f, "newName");
  if (name) {
    const n = 1 + Math.max(0, ...rows.filter((x) => x.key.startsWith("C")).map((x) => Number(x.key.slice(1))));
    rows.push({ ...blank({ key: `C${n}`, selected: true } as Item), name });
  }
  const removed = go.startsWith("del:C") ? go.slice(4) : undefined;
  saveItems(r, rows, { removed });
  leave(id, "initiatives", f);
}

export async function savePriorities(id: number, f: FormData) {
  const r = need(id), { rows, items, weights } = rowsOf(r);
  const byKey = new Map(items.map((x) => [x.key, x])), kept = new Set(f.getAll("keep").map(String)), shown = new Set(f.getAll("key").map(String));
  for (const x of rows) {
    const it = byKey.get(x.key)!;
    if (!shown.has(x.key)) continue;
    // Only what the user changed is stored, so untouched values keep following the suggestion.
    for (const k of ["impact", "effort", "data", "risk"] as const) { const v = int(f, `${k}_${x.key}`, 1, 5); if (v !== null && v !== it[k]) x[k] = v; }
    if (kept.has(x.key) !== it.inPlan) x.keep = kept.has(x.key) ? 1 : 0;
  }
  const w = { ...weights };
  for (const k of ["impact", "ease", "data", "safety"] as const) w[k] = int(f, `w_${k}`, 0, 100) ?? w[k];
  saveItems(r, rows, { weights: w });
  leave(id, "priorities", f);
}

export async function savePlan(id: number, f: FormData) {
  const r = need(id), { rows, items } = rowsOf(r), ar = f.get("lang") === "ar";
  const byKey = new Map(items.map((x) => [x.key, x])), shown = new Set(f.getAll("key").map(String)), reset = str(f, "go") === "reset";
  for (const x of rows) {
    if (reset) x.quarter = null;
    if (!shown.has(x.key)) continue;
    const it = byKey.get(x.key)!, d = int(f, `dur_${x.key}`, 1, 4);
    if (!reset) x.quarter = int(f, `q_${x.key}`, 1, 5);
    if (d !== null && d !== it.duration) x.duration = d;
    x.cost = money(f, `cost_${x.key}`);
    for (const k of ["owner", "kpi"] as const) { const v = str(f, `${k}_${x.key}`); if (v !== it[k][ar ? "ar" : "en"]) x[k] = v; }
  }
  saveItems(r, rows);
  leave(id, "plan", f);
}

export async function moveItem(id: number, key: string, quarter: number) {
  const r = getR(id);
  if (!r || !Number.isInteger(quarter) || quarter < 1 || quarter > 5) return;
  const { rows } = rowsOf(r), x = rows.find((y) => y.key === key);
  if (!x) return;
  x.quarter = quarter;
  saveItems(r, rows);
  revalidatePath("/ai-roadmap", "layout");
}

export async function removeRoadmap(id: number) {
  deleteR(id);
  revalidatePath("/ai-roadmap");
}
