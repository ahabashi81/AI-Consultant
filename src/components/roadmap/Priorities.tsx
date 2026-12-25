import type { Lang } from "@/lib/roadmap/library";
import { MIN_SCORE, laneOf } from "@/lib/roadmap/model";
import type { Roadmap, loadAll } from "@/lib/roadmap/store";
import { savePriorities } from "@/app/ai-roadmap/actions";
import { Bar, FORM, Head, LANE_COLOR, LANE_NAME } from "./ui";

const GREY = "#77728E";
export default function Priorities({ r, all, lang, saved }: { r: Roadmap; all: ReturnType<typeof loadAll>; lang: Lang; saved: boolean }) {
  const ar = lang === "ar", { weights } = all, rated = all.items.filter((x) => x.selected).sort((a, b) => b.score - a.score || a.no - b.no);
  const color = (x: (typeof rated)[number]) => (x.inPlan ? LANE_COLOR[laneOf(x, r.source)] : GREY);
  const W = [["impact", ar ? "الأثر" : "Impact"], ["ease", ar ? "سهولة التنفيذ" : "Ease"], ["data", ar ? "جاهزية البيانات" : "Data readiness"], ["safety", ar ? "انخفاض المخاطر" : "Low risk"]] as const;
  const C = [["impact", ar ? "الأثر" : "Impact"], ["effort", ar ? "الجهد" : "Effort"], ["data", ar ? "البيانات" : "Data"], ["risk", ar ? "المخاطر" : "Risk"]] as const;
  const label: Record<string, string> = ar ? { "5-1": "ابدأ بها", "5-5": "خطّط لها", "1-1": "سريعة ومساندة", "1-5": "أجّلها" } : { "5-1": "Start here", "5-5": "Plan for it", "1-1": "Quick support", "1-5": "Postpone" };
  return (
    <form id={FORM} action={savePriorities.bind(null, r.id)}>
      <input type="hidden" name="lang" value={lang} />
      <Head h={ar ? "بماذا نبدأ؟" : "What comes first?"} p={ar ? "لكل مبادرة درجة من 5. الدرجات والأوزان مقترحة، فعدّلها ثم اضغط حفظ لتحديث الترتيب." : "Each initiative gets a score out of 5. Scores and weights are suggestions: change them, then save to update the ranking."} />
      <div className="wt"><b>{ar ? "الأوزان %" : "Weights %"}</b>{W.map(([k, l]) => <label key={k}>{l}<input type="number" name={`w_${k}`} min={0} max={100} required defaultValue={weights[k]} /></label>)}</div>
      {rated.length === 0 ? <p className="warn">{ar ? "لم تختر أي مبادرة بعد. ارجع إلى خطوة المبادرات." : "No initiatives selected yet. Go back to the Initiatives step."}</p> : (
        <div className="mm">
          <div className="mq-card">
            <h2>{ar ? "الترتيب" : "Ranking"}</h2>
            <div className="rk rh"><span /><span>{ar ? "المبادرة" : "Initiative"}</span>{C.map(([k, l]) => <span key={k}>{l}</span>)}<span>{ar ? "الدرجة" : "Score"}</span><span>{ar ? "في الخارطة" : "In roadmap"}</span></div>
            {rated.map((x) => (
              <div key={x.key} className={"rk" + (x.inPlan ? "" : " of")}>
                <input type="hidden" name="key" value={x.key} />
                <b className="dn" style={{ background: color(x) }}>{x.no}</b><span>{x.name[lang]}{x.needed && x.score < MIN_SCORE && <small>{ar ? "يعتمد عليها غيرها" : "Others depend on it"}</small>}</span>
                {C.map(([k, l]) => <select key={k} name={`${k}_${x.key}`} defaultValue={x[k]} aria-label={`${l}: ${x.name[lang]}`}>{[1, 2, 3, 4, 5].map((n) => <option key={n}>{n}</option>)}</select>)}
                <strong>{x.score.toFixed(1)}</strong><input type="checkbox" name="keep" value={x.key} defaultChecked={x.inPlan} aria-label={`${ar ? "في الخارطة" : "In roadmap"}: ${x.name[lang]}`} />
              </div>
            ))}
          </div>
          <div className="mq-card">
            <h2>{ar ? "الأثر مقابل الجهد" : "Impact against effort"}</h2>
            <p className="axy">{ar ? "↑ أثر أكبر" : "↑ Higher impact"}</p>
            <div className="mx">{[5, 4, 3, 2, 1].flatMap((im) => [1, 2, 3, 4, 5].map((ef) => (
              <div key={`${im}-${ef}`} className={im >= 4 ? (ef <= 3 ? "q1" : "q2") : ef <= 3 ? "q3" : "q4"}>
                {label[`${im}-${ef}`] && <em className={ef === 5 ? "e" : ""}>{label[`${im}-${ef}`]}</em>}
                {rated.filter((x) => x.impact === im && x.effort === ef).map((x) => <b key={x.key} className="dn" title={x.name[lang]} style={{ background: color(x) }}>{x.no}</b>)}
              </div>)))}</div>
            <div className="axx"><span>{ar ? "جهد أقل" : "Less effort"}</span><span>{ar ? "جهد أكبر" : "More effort"}</span></div>
            <div className="mq-lg">{(["base", "tech", "use"] as const).map((l) => <span key={l}><i style={{ background: LANE_COLOR[l] }} />{LANE_NAME[l][lang]}</span>)}<span><i style={{ background: GREY }} />{ar ? "خارج الخارطة" : "Not in the roadmap"}</span></div>
            <div className="mq-tip" style={{ margin: "14px 0 0" }}>{ar ? `المبادرة التي تقل درجتها عن ${MIN_SCORE} تخرج من الخارطة، إلا إذا اعتمدت عليها مبادرة أخرى أو أبقيتها بنفسك.` : `An initiative scoring below ${MIN_SCORE} is left out of the roadmap, unless another one depends on it or you keep it yourself.`}</div>
          </div>
        </div>
      )}
      <Bar lang={lang} next="plan" saved={saved} saveLabel={ar ? "حفظ وتحديث الترتيب" : "Save and update ranking"} />
    </form>
  );
}
