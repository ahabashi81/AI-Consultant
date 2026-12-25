import { GOALS, SECTORS, type Lang } from "@/lib/roadmap/library";
import { num } from "@/lib/roadmap/model";
import { sources, type Roadmap } from "@/lib/roadmap/store";
import { entityNames } from "@/lib/naii/store";
import { saveProfile } from "@/app/ai-roadmap/actions";
import { Bar, FORM, Head } from "./ui";

export default function Profile({ r, lang, saved }: { r: Roadmap | null; lang: Lang; saved: boolean }) {
  const ar = lang === "ar", src = sources(), goals: string[] = r ? JSON.parse(r.goals) : [];
  const chosen = r ? (r.source === "manual" ? "manual" : `${r.source}:${r.sourceId}`) : src.maturity.length ? `maturity:${src.maturity[0].id}` : src.naii.length ? `naii:${src.naii[0].id}` : "manual";
  const list = (k: "maturity" | "naii", unit: string) => src[k].length === 0
    ? <small>{ar ? "لا توجد تقييمات محفوظة بعد." : "No saved assessments yet."}</small>
    : src[k].map((x) => <label key={x.id} className="opt"><input type="radio" name="source" value={`${k}:${x.id}`} defaultChecked={chosen === `${k}:${x.id}`} /><span><b>{x.entity}</b>{x.cycle && ` · ${x.cycle}`}<small>{x.answered}/{x.total} {unit}</small></span></label>);
  return (
    <form id={FORM} action={saveProfile.bind(null, r?.id ?? null)}>
      <input type="hidden" name="lang" value={lang} />
      <Head h={ar ? "ملف الجهة" : "The entity"} p={ar ? "من الجهة، وماذا تريد هذا العام، ومن أي تقييم نبدأ." : "Who the entity is, what it wants this year, and which assessment to start from."} />
      <div className="mq-card f4">
        <label>{ar ? "اسم الجهة" : "Entity name"}<input name="entity" list="rm-ent" required maxLength={200} defaultValue={r?.entity ?? ""} /></label>
        <datalist id="rm-ent">{entityNames().map((n) => <option key={n} value={n} />)}</datalist>
        <label>{ar ? "القطاع" : "Sector"}<select name="sector" defaultValue={r?.sector ?? "gov"}>{SECTORS.map((s) => <option key={s.key} value={s.key}>{s.name[lang]}</option>)}</select></label>
        <label>{ar ? "سنة الخارطة" : "Roadmap year"}<input name="year" type="number" min={2024} max={2050} required defaultValue={r?.year ?? 2027} /></label>
        <label>{ar ? "الميزانية بالريال (اختياري)" : "Budget in SAR (optional)"}<input name="budget" inputMode="numeric" pattern="[0-9, ]*" title={ar ? "أرقام فقط" : "Numbers only"} placeholder={ar ? "مثال: 5,000,000" : "e.g. 5,000,000"} defaultValue={r?.budget != null ? num(r.budget) : ""} /></label>
      </div>
      <div className="mq-card">
        <h2>{ar ? "أهداف الجهة" : "Goals"}</h2><p className="mq-sub">{ar ? "اختر ما ينطبق. تظهر الأهداف في التقرير." : "Choose what applies. Goals appear in the report."}</p>
        <div className="ch">{GOALS.map((g) => <label key={g.key}><input type="checkbox" name="goal" value={g.key} defaultChecked={goals.includes(g.key)} /><span>{g.name[lang]}</span></label>)}
          <input name="otherGoal" maxLength={200} aria-label={ar ? "هدف آخر" : "Another goal"} placeholder={ar ? "هدف آخر" : "Another goal"} defaultValue={r?.otherGoal ?? ""} /></div>
      </div>
      <div className="mq-card">
        <h2>{ar ? "من أي تقييم نأخذ الفجوات؟" : "Where do the gaps come from?"}</h2><p className="mq-sub">{ar ? "تُقرأ النتائج من التقييم مباشرة، فلا تدخلها مرة أخرى." : "Results are read straight from the assessment, so you don't enter them again."}</p>
        <div className="g3x">
          <div className="src"><b>{ar ? "تقييم نبيه لنضج الذكاء الاصطناعي" : "Nabeh AI Maturity Assessment"}</b><p>{ar ? "فيه المستوى الحالي والمستهدف والأهمية، فتُحسب الفجوات تلقائيًا." : "Has current level, target and importance, so gaps are calculated for you."}</p>{list("maturity", ar ? "نشاطًا" : "activities")}</div>
          <div className="src"><b>{ar ? "تقييم المؤشر الوطني NAII" : "NAII assessment"}</b><p>{ar ? "فيه المستوى الحالي فقط. تختار المستهدف لكل محور في الخطوة التالية." : "Has the current level only. You choose a target for each axis in the next step."}</p>{list("naii", ar ? "سؤالًا" : "questions")}</div>
          <div className="src"><b>{ar ? "بدون تقييم" : "No assessment"}</b><p>{ar ? "تقدّر بنفسك المستوى الحالي والمستهدف والأهمية لسبع قدرات." : "You estimate current level, target and importance for seven capabilities."}</p><label className="opt"><input type="radio" name="source" value="manual" defaultChecked={chosen === "manual"} /><span><b>{ar ? "تقدير سريع" : "Quick estimate"}</b></span></label></div>
        </div>
      </div>
      <Bar lang={lang} next="gaps" saved={saved} />
    </form>
  );
}
