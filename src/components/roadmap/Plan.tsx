import type { Lang } from "@/lib/roadmap/library";
import { NEXT_YEAR, laneOf, money, num, summarize } from "@/lib/roadmap/model";
import type { Roadmap, loadAll } from "@/lib/roadmap/store";
import { savePlan } from "@/app/ai-roadmap/actions";
import { Bar, FORM, Head, LANE_COLOR } from "./ui";
import Gantt from "./Gantt";
import { lanes, toBars } from "./chart";

export default function Plan({ r, all, lang, saved }: { r: Roadmap; all: ReturnType<typeof loadAll>; lang: Lang; saved: boolean }) {
  const ar = lang === "ar", s = summarize(all.items), name = (k: string) => all.items.find((x) => x.key === k)!.name[lang];
  const Q = ar ? ["", "الربع 1", "الربع 2", "الربع 3", "الربع 4", "العام التالي"] : ["", "Q1", "Q2", "Q3", "Q4", "Next year"], sar = ar ? "ريال" : "SAR";
  const late = s.plan.filter((x) => x.late.length), past = s.thisYear.filter((x) => x.quarter + x.duration - 1 > 4), over = r.budget !== null && s.total > r.budget;
  return (
    <>
      <Head h={ar ? `خارطة ${r.year}` : `${r.year} roadmap`} p={ar ? "اسحب أي مبادرة إلى ربع آخر، أو اختر الربع من الجدول." : "Drag an initiative to another quarter, or choose the quarter in the table."} />
      {s.plan.length === 0 ? <p className="warn">{ar ? "لا توجد مبادرات في الخارطة بعد. ارجع إلى خطوة الأولويات." : "No initiatives in the roadmap yet. Go back to the Priorities step."}</p> : <>
        {(late.length > 0 || past.length > 0 || over) && <ul className="warn">
          {late.map((x) => <li key={x.key}>{ar ? `«${x.name.ar}» تبدأ قبل انتهاء: ${x.late.map(name).join("، ")}.` : `“${x.name.en}” starts before this finishes: ${x.late.map(name).join(", ")}.`}</li>)}
          {past.map((x) => <li key={x.key}>{ar ? `«${x.name.ar}» لا تنتهي داخل ${r.year}.` : `“${x.name.en}” does not finish within ${r.year}.`}</li>)}
          {over && <li>{ar ? `التكلفة ${money(s.total, lang)} ريال أعلى من الميزانية ${money(r.budget!, lang)} ريال.` : `The cost, SAR ${money(s.total, lang)}, is above the budget of SAR ${money(r.budget!, lang)}.`}</li>}
        </ul>}
        <div className="mq-card"><Gantt lang={lang} bars={toBars(s.plan, r.source, lang)} perQuarter={s.perQuarter} moveId={r.id} {...lanes(lang)} /></div>
      </>}
      <form id={FORM} action={savePlan.bind(null, r.id)}>
        <input type="hidden" name="lang" value={lang} />
        {s.plan.length > 0 && <div className="mq-card">
          <div className="tp"><h2>{ar ? "تفاصيل المبادرات" : "Initiative details"}</h2><button className="mq-btn ghost sm" name="go" value="reset">{ar ? "إعادة المواعيد المقترحة" : "Reset to suggested timing"}</button></div>
          <p className="mq-sub" style={{ margin: "4px 0 8px" }}>{ar ? "«تلقائي» يعني أن الأداة تختار الربع حسب الدرجة وما تعتمد عليه المبادرة. أدخل التكلفة بالريال." : "“Auto” means the tool picks the quarter from the score and what the initiative depends on. Enter costs in SAR."}</p>
          <table className="dtb"><thead><tr><th /><th>{ar ? "المبادرة" : "Initiative"}</th><th>{ar ? "البداية" : "Start"}</th><th>{ar ? "المدة" : "Length"}</th><th>{ar ? "التكلفة" : "Cost"}</th><th>{ar ? "المالك" : "Owner"}</th><th>{ar ? "مؤشر الأداء" : "KPI"}</th></tr></thead>
            <tbody>{s.plan.map((x) => {
              const v = (k: string) => `${k}-${x.key}-${r.updatedAt}-${lang}-${x.quarter}-${x.autoQuarter}`, l = (t: string) => `${t}: ${x.name[lang]}`;
              return (
                <tr key={x.key}>
                  <td><input type="hidden" name="key" value={x.key} /><b className="dn" style={{ background: LANE_COLOR[laneOf(x, r.source)] }}>{x.no}</b></td>
                  <td><strong>{x.name[lang]}</strong>{x.after.some((k) => s.plan.some((y) => y.key === k)) && <small>{ar ? "بعد: " : "After: "}{x.after.filter((k) => s.plan.some((y) => y.key === k)).map(name).join(ar ? "، " : ", ")}</small>}</td>
                  <td><select key={v("q")} name={`q_${x.key}`} aria-label={l(ar ? "البداية" : "Start")} defaultValue={x.autoQuarter ? "" : x.quarter}><option value="">{ar ? "تلقائي" : "Auto"} ({Q[x.quarter]})</option>{[1, 2, 3, 4, NEXT_YEAR].map((q) => <option key={q} value={q}>{Q[q]}</option>)}</select></td>
                  <td><select name={`dur_${x.key}`} aria-label={l(ar ? "المدة" : "Length")} defaultValue={x.duration}>{[1, 2, 3, 4].map((d) => <option key={d} value={d}>{ar ? ["ربع", "ربعان", "3 أرباع", "4 أرباع"][d - 1] : `${d} quarter${d > 1 ? "s" : ""}`}</option>)}</select></td>
                  <td><input className="n" name={`cost_${x.key}`} aria-label={l(ar ? "التكلفة" : "Cost")} inputMode="numeric" pattern="[0-9, ]*" title={ar ? "أرقام فقط" : "Numbers only"} placeholder={sar} defaultValue={x.cost !== null ? num(x.cost) : ""} /></td>
                  <td><input name={`owner_${x.key}`} maxLength={200} aria-label={l(ar ? "المالك" : "Owner")} defaultValue={x.owner[lang]} /></td>
                  <td><input name={`kpi_${x.key}`} maxLength={200} aria-label={l(ar ? "مؤشر الأداء" : "KPI")} defaultValue={x.kpi[lang]} title={x.kpi[lang]} /></td>
                </tr>);
            })}</tbody>
            <tfoot><tr><td /><td colSpan={3}>{ar ? `إجمالي ${r.year}` : `${r.year} total`}{s.noCost > 0 && <small>{ar ? `${s.noCost} مبادرات بلا تكلفة بعد` : `${s.noCost} initiatives have no cost yet`}</small>}</td><td colSpan={3}>{num(s.total)} {sar}{r.budget !== null && <small>{ar ? `من ميزانية ${num(r.budget)}` : `of a ${num(r.budget)} budget`}</small>}</td></tr></tfoot>
          </table>
        </div>}
        <Bar lang={lang} next="report" saved={saved} />
      </form>
    </>
  );
}
