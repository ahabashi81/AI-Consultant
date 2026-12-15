"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { isAuthed } from "@/lib/auth";
import { framework, MAX_SCORE } from "@/lib/naii/scoring";
import * as store from "@/lib/naii/store";

const allCodes = new Set(framework.flatMap((p) => p.axes.flatMap((a) => a.domains.flatMap((d) => d.questions.map((q) => q.code)))));

export async function createAssessmentAction(form: FormData) {
  const entity = String(form.get("entity") ?? "").trim();
  if (!entity) redirect("/naii-assessment?error=entity");
  const title = String(form.get("title") ?? "").trim() || "تقييم المؤشر الوطني للذكاء الاصطناعي";
  const id = store.createAssessment(entity, title, String(form.get("cycle") ?? "").trim());
  redirect(`/naii-assessment/${id}/entry`);
}

function rowsFrom(form: FormData) {
  return form.getAll("qid").map(String).filter((c) => allCodes.has(c)).map((code) => {
    const raw = String(form.get(`score_${code}`) ?? "");
    const n = raw === "" ? null : Number(raw);
    return {
      code,
      score: n !== null && Number.isInteger(n) && n >= 0 && n <= MAX_SCORE ? n : null,
      currentState: String(form.get(`state_${code}`) ?? "").trim(),
      owner: String(form.get(`owner_${code}`) ?? "").trim(),
      evidence: String(form.get(`evidence_${code}`) ?? "").trim(),
    };
  });
}

// One-page entry: create the assessment and save every answer, then open the results.
export async function createWithAnswersAction(form: FormData) {
  const entity = String(form.get("entity") ?? "").trim();
  if (!entity) redirect("/naii-assessment/new");
  const id = store.createAssessment(entity, "تقييم المؤشر الوطني للذكاء الاصطناعي", String(form.get("cycle") ?? "").trim());
  store.saveAnswers(id, rowsFrom(form));
  revalidatePath("/naii-assessment");
  redirect(form.get("go") === "save" ? `/naii-assessment/${id}/entry?saved=1` : `/naii-assessment/${id}`);
}

export async function saveAllAction(id: number, form: FormData) {
  const entity = String(form.get("entity") ?? "").trim();
  if (entity) store.updateAssessment(id, entity, String(form.get("cycle") ?? "").trim());
  store.saveAnswers(id, rowsFrom(form));
  revalidatePath(`/naii-assessment/${id}`, "layout");
  revalidatePath("/naii-assessment");
  redirect(form.get("go") === "save" ? `/naii-assessment/${id}/entry?saved=1` : `/naii-assessment/${id}`);
}

export async function saveAnswersAction(id: number, back: string, form: FormData) {
  const rows = form.getAll("qid").map(String).filter((c) => allCodes.has(c)).map((code) => {
    const raw = String(form.get(`score_${code}`) ?? "");
    const n = raw === "" ? null : Number(raw);
    return {
      code,
      score: n !== null && Number.isInteger(n) && n >= 0 && n <= MAX_SCORE ? n : null,
      currentState: String(form.get(`state_${code}`) ?? "").trim(),
      owner: String(form.get(`owner_${code}`) ?? "").trim(),
      evidence: String(form.get(`evidence_${code}`) ?? "").trim(),
    };
  });
  store.saveAnswers(id, rows);
  revalidatePath(`/naii-assessment/${id}`, "layout");
  redirect(back.startsWith("/naii-assessment/") ? back : `/naii-assessment/${id}`);
}

export async function setStatusAction(id: number, form: FormData) {
  store.setStatus(id, String(form.get("status") ?? "DRAFT"));
  revalidatePath(`/naii-assessment/${id}`, "layout");
}

// Deleting an assessment needs the Settings password (same login as the Settings page).
export async function deleteAssessmentAction(id: number) {
  if (!(await isAuthed())) redirect("/settings");
  store.deleteAssessment(id);
  revalidatePath("/naii-assessment");
  redirect("/naii-assessment");
}
