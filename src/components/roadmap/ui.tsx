import Link from "next/link";
import type { Lang } from "@/lib/roadmap/library";
import { STEPS, type Lane, type Priority, type Step } from "@/lib/roadmap/model";

export const LANE_COLOR: Record<Lane, string> = { base: "#5D4FC0", tech: "#2E7F9E", use: "#C2651F" };
export const LANE_NAME: Record<Lane, { ar: string; en: string }> = {
  base: { ar: "الأساسيات", en: "Foundations" }, tech: { ar: "البيانات والتقنية", en: "Data & technology" }, use: { ar: "حالات الاستخدام", en: "Use cases" },
};
export const PRIORITY: Record<Priority, { ar: string; en: string }> = {
  high: { ar: "عالية", en: "High" }, medium: { ar: "متوسطة", en: "Medium" }, low: { ar: "منخفضة", en: "Low" }, none: { ar: "—", en: "—" },
};
const STEP_NAME: Record<Step, { ar: string; en: string }> = {
  profile: { ar: "ملف الجهة", en: "Entity" }, gaps: { ar: "الفجوات", en: "Gaps" }, initiatives: { ar: "المبادرات", en: "Initiatives" },
  priorities: { ar: "الأولويات", en: "Priorities" }, plan: { ar: "الخارطة", en: "Roadmap" }, report: { ar: "التقرير", en: "Report" },
};
export const TITLE = { ar: "خارطة طريق الذكاء الاصطناعي", en: "AI Roadmap Builder" };
export const FORM = "rm-form";

/** Breadcrumb, language switch and the six steps. Inside a step with a form the buttons submit it, so moving never loses input. */
export function Top({ id, entity, year, step, lang, form, extra }: { id: number | null; entity: string; year: number | null; step: Step; lang: Lang; form: boolean; extra?: React.ReactNode }) {
  const q = lang === "ar" ? "?lang=ar" : "", other = lang === "ar" ? "" : "?lang=ar", at = STEPS.indexOf(step), sw = lang === "ar" ? "English" : "عربي";
  return (
    <div className="mq-noprint">
      {form && <button form={FORM} name="go" value="save" hidden />}{/* first button of the form, so the Enter key saves */}
      <div className="tp">
        <div className="mq-crumb"><Link href={`/ai-roadmap${q}`}>{TITLE[lang]}</Link> › {entity}{year ? ` · ${year}` : ""}</div>
        <div className="tp">
          {id !== null && form ? <button className="mq-lang" form={FORM} name="go" value="lang">{sw}</button> : <Link className="mq-lang" href={id === null ? `/ai-roadmap/new${other}` : `/ai-roadmap/${id}/${step}${other}`}>{sw}</Link>}
          {extra}
        </div>
      </div>
      <nav className="st" aria-label={lang === "ar" ? "الخطوات" : "Steps"}>
        {STEPS.map((s, i) => {
          const inner = <><b>{i < at ? "✓" : i + 1}</b>{STEP_NAME[s][lang]}</>, cls = i < at ? "d" : i === at ? "on" : "";
          if (id === null || i === at) return <span key={s} className={cls} aria-current={i === at ? "step" : undefined}>{inner}</span>;
          return form ? <button key={s} className={cls} form={FORM} name="go" value={s}>{inner}</button> : <Link key={s} className={cls} href={`/ai-roadmap/${id}/${s}${q}`}>{inner}</Link>;
        })}
      </nav>
    </div>
  );
}

export function Head({ h, p }: { h: string; p: string }) {
  return <><h1>{h}</h1><p className="mq-sub big">{p}</p></>;
}

/** Save and next buttons of a step that has a form. */
export function Bar({ lang, next, saved, saveLabel }: { lang: Lang; next: Step; saved: boolean; saveLabel?: string }) {
  const ar = lang === "ar";
  return (
    <div className="mq-bar">
      <div className="tp"><button className="mq-btn ghost" name="go" value="save">{saveLabel ?? (ar ? "حفظ" : "Save")}</button>{saved && <span className="mq-ok" role="status">{ar ? "✓ تم الحفظ" : "✓ Saved"}</span>}</div>
      <button className="mq-btn" name="go" value={next}>{ar ? "التالي: " : "Next: "}{STEP_NAME[next][lang]} {ar ? "←" : "→"}</button>
    </div>
  );
}

export function Seg({ name, cls, from, value, label, none }: { name: string; cls: string; from: 0 | 1; value: number | null; label: string; none: string }) {
  return (
    <div className={`mq-seg ${cls}`} role="radiogroup" aria-label={label}>
      {[0, 1, 2, 3, 4, 5].slice(from).map((n) => (
        <label key={n}><input type="radio" name={name} value={n} defaultChecked={value === n} /><span>{n === 0 ? none : n}</span></label>
      ))}
    </div>
  );
}
