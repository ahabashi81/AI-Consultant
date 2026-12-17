"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { ALL_ACTIVITIES, CAPS } from "@/lib/maturity/model";
import { createM, saveM } from "@/lib/maturity/store";

const q = (en: boolean) => (!en ? "&lang=ar" : "");
const int = (v: FormDataEntryValue | null, min: number) => {
  const n = v === null || v === "" ? NaN : Number(v);
  return Number.isInteger(n) && n >= min && n <= 5 ? n : null;
};

export async function createMAction(form: FormData) {
  const en = form.get("lang") === "en";
  const entity = String(form.get("entity") ?? "").trim();
  if (!entity) redirect(`/ai-maturity/new${!en ? "?lang=ar" : ""}`);
  const id = createM(entity, String(form.get("cycle") ?? "").trim());
  revalidatePath("/ai-maturity");
  redirect(`/ai-maturity/${id}/entry?cap=1${q(en)}`);
}

export async function saveMAction(id: number, cap: number, form: FormData) {
  const en = form.get("lang") === "en";
  const rows = form.getAll("code").map(String).filter((c) => ALL_ACTIVITIES.includes(c)).map((code) => ({
    code, current: int(form.get(`cur_${code}`), 0), target: int(form.get(`tgt_${code}`), 1), importance: int(form.get(`imp_${code}`), 1),
  }));
  saveM(id, rows);
  revalidatePath("/ai-maturity", "layout");
  const go = String(form.get("go") ?? "save");
  if (go === "results") redirect(`/ai-maturity/${id}${!en ? "?lang=ar" : ""}`);
  if (go === "next" && cap < CAPS.length) redirect(`/ai-maturity/${id}/entry?cap=${cap + 1}${q(en)}`);
  redirect(`/ai-maturity/${id}/entry?cap=${cap}&saved=1${q(en)}`);
}
