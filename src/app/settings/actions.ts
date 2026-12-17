"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { update, insert, remove, count, transaction, resetToDefaults, type Table } from "@/lib/db";
import { COOKIE, checkPassword, isAuthed, tokenFor } from "@/lib/auth";
import { tables, type TableKey, type TableCfg } from "./tables";

async function guard() {
  if (!(await isAuthed())) redirect("/settings");
}

const done = (section: string) => {
  revalidatePath("/", "layout");
  redirect(section === "entity" ? "/settings/entities?saved=1#entity" : `/settings?saved=${section}#${section}`);
};

export async function login(form: FormData) {
  const pw = String(form.get("password") ?? "");
  if (!checkPassword(pw)) redirect("/settings?error=1");
  (await cookies()).set(COOKIE, tokenFor(pw), { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 12 });
  redirect("/settings");
}

export async function logout() {
  (await cookies()).delete(COOKIE);
  redirect("/settings");
}

export async function saveSettings(form: FormData) {
  await guard();
  transaction(() => {
    for (const [k, v] of form.entries()) {
      if (!k.startsWith("setting:")) continue;
      const value = Number(v);
      if (!Number.isFinite(value)) continue;
      update("setting", "key", k.slice(8), { value });
    }
  });
  done("general");
}

function parse(type: string, raw: FormDataEntryValue | null) {
  if (type === "bool") return raw === "on";
  const s = String(raw ?? "");
  if (type === "text") return s;
  const n = type === "int" ? Math.round(Number(s)) : Number(s);
  return Number.isFinite(n) ? n : 0;
}

export async function saveTable(table: TableKey, form: FormData) {
  await guard();
  const cfg: TableCfg = tables[table];
  const t = cfg.model as Table;
  const ids = new Set<string>();
  for (const k of form.keys()) if (/^\d+:/.test(k)) ids.add(k.split(":")[0]);
  transaction(() => {
    for (const id of ids) {
      if (cfg.canAdd && form.get(`${id}:_delete`) === "on") { remove(t, cfg.idField, Number(id)); continue; }
      const data: Record<string, unknown> = {};
      for (const f of cfg.fields) data[f.name] = parse(f.type, form.get(`${id}:${f.name}`));
      update(t, cfg.idField, Number(id), data);
    }
  });
  done(table);
}

export async function addRow(table: TableKey) {
  await guard();
  const cfg: TableCfg = tables[table];
  const t = cfg.model as Table;
  insert(t, { ...cfg.blank, sort: count(t) });
  done(table);
}

export async function resetAll() {
  await guard();
  resetToDefaults();
  done("general");
}
