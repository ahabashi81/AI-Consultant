import { REFERENCES, isGov, type Lang } from "@/lib/roadmap/library";
import { f1, type Item } from "@/lib/roadmap/model";
import type { Roadmap, loadAll } from "@/lib/roadmap/store";
import { saveInitiatives } from "@/app/ai-roadmap/actions";
import { Bar, FORM, Head, LANE_COLOR } from "./ui";

export default function Initiatives({ r, all, lang, saved }: { r: Roadmap; all: ReturnType<typeof loadAll>; lang: Lang; saved: boolean }) {
  const ar = lang === "ar", { items, gaps } = all, gov = isGov(r.sector), n = items.filter((x) => x.selected).length;
  const row = (x: Item) => (
    <div key={x.key} className="iv">
      <label><input type="checkbox" name="pick" value={x.key} defaultChecked={x.selected} /><i>✓</i><span>{x.name[lang]}</span></label>
      {x.custom ? <button className="del" name="go" value={`del:${x.key}`} aria-label={`${ar ? "حذف" : "Delete"} ${x.name[lang]}`}>{ar ? "حذف" : "Delete"}</button> : gov && x.domain && <small>NAII · {x.domain[lang]}</small>}
    </div>
  );
  return (
    <form id={FORM} action={saveInitiatives.bind(null, r.id)}>
      <input type="hidden" name="lang" value={lang} />
      <Head h={ar ? "المبادرات المقترحة" : "Suggested initiatives"} p={ar ? "اخترنا لك مبادرات للفجوات الأعلى أولوية وما تعتمد عليه. غيّر الاختيار كما تريد." : "We picked initiatives for the top gaps, plus what they depend on. Change the choice as you like."} />
      <div className="tp" style={{ marginBottom: 12 }}>
        <span className="mq-chip" style={{ background: "#382E68", margin: 0 }}>{ar ? `${n} مختارة من ${items.length}` : `${n} of ${items.length} selected`}</span>
        <div className="add"><input name="newName" maxLength={200} aria-label={ar ? "حالة استخدام جديدة" : "New use case"} placeholder={ar ? "حالة استخدام خاصة بالجهة" : "A use case of this entity"} /><button className="mq-btn sm" name="go" value="save">{ar ? "+ أضف" : "+ Add"}</button></div>
      </div>
      <div className="cols">
        {gaps.map((g) => (
          <div key={g.id} className="mq-card gc" style={{ borderTop: `4px solid ${g.color}` }}>
            <div className="tp"><h2>{g.name[lang]}</h2><small>{ar ? "الفجوة" : "Gap"} {f1(g.gap)}</small></div>
            {items.filter((x) => x.axis === g.id).map(row)}
          </div>
        ))}
        <div className="mq-card gc" style={{ borderTop: `4px solid ${LANE_COLOR.use}` }}>
          <div className="tp"><h2>{ar ? "حالات الاستخدام" : "Use cases"}</h2><small>{ar ? "تخدم أهداف الجهة" : "Serve the entity's goals"}</small></div>
          {items.filter((x) => x.useCase).map(row)}
        </div>
      </div>
      <div className="mq-tip ref"><b>{ar ? "المكتبة من إعداد نبيه. مراجع ذات صلة: " : "Library prepared by Nabeh. Related references: "}</b>
        {REFERENCES.filter((x) => gov || !x.gov).map((x, i) => <span key={x.url}>{i > 0 && " · "}<a href={x.url} target="_blank" rel="noreferrer">{x.name[lang]}</a></span>)}</div>
      <Bar lang={lang} next="priorities" saved={saved} />
    </form>
  );
}
