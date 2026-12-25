import Link from "next/link";
import type { Lang } from "@/lib/roadmap/library";
import { f1, overall } from "@/lib/roadmap/model";
import type { Roadmap, loadAll } from "@/lib/roadmap/store";
import { saveGapsAction } from "@/app/ai-roadmap/actions";
import { Bar, FORM, Head, PRIORITY, Seg } from "./ui";

export default function Gaps({ r, all, lang, saved }: { r: Roadmap; all: ReturnType<typeof loadAll>; lang: Lang; saved: boolean }) {
  const ar = lang === "ar", { gaps, axes, missing } = all, side = ar ? "right" : "left", typed = r.source !== "maturity";
  const cur = overall(axes, "current"), tgt = overall(axes, "target"), top = gaps.filter((g) => g.gap).slice(0, 3);
  const pos = (v: number) => ({ [side]: `${v * 20}%` });
  const from = { maturity: ar ? "مأخوذة من تقييم النضج" : "Read from the maturity assessment", naii: ar ? "المستوى الحالي من تقييم NAII، والمستهدف والأهمية منك" : "Current level from the NAII assessment; you set target and importance", manual: ar ? "حسب تقديرك" : "Based on your estimate" }[r.source];
  return (
    <form id={FORM} action={saveGapsAction.bind(null, r.id)}>
      <input type="hidden" name="lang" value={lang} />
      <Head h={ar ? "أين الفجوات؟" : "Where are the gaps?"} p={`${from}. ${ar ? "الأولوية = حجم الفجوة × أهميتها للجهة." : "Priority = size of the gap × its importance to the entity."}`} />
      {missing && <p className="warn">{ar ? "التقييم المرتبط غير موجود. اختر تقييمًا آخر من خطوة ملف الجهة." : "The linked assessment no longer exists. Choose another one in the Entity step."}</p>}
      {typed && (
        <div className="mq-card">
          <h2>{ar ? "حدّد المستويات" : "Set the levels"}</h2>
          <p className="mq-sub">{ar ? "المستويات من 1 (بداية) إلى 5 (ريادة). الأهمية من 1 (غير مهم) إلى 5 (مهم جدًا)." : "Levels run from 1 (starting) to 5 (leading). Importance runs from 1 (not important) to 5 (very important)."}</p>
          <div className="mq-grid mq-gh"><div /><div className="h c">{ar ? "المستوى الحالي" : "Current level"}</div><div className="h t">{ar ? "المستهدف نهاية السنة" : "Target by year end"}</div><div className="h m">{ar ? "الأهمية" : "Importance"}</div></div>
          {axes.map((a) => (
            <div key={a.id} className="mq-grid mq-gr">
              <div className="act">{a.name[lang]}</div>
              {r.source === "manual" ? <Seg name={`cur_${a.id}`} cls="c" from={0} value={a.current} label={`${a.name[lang]}: ${ar ? "الحالي" : "current"}`} none={ar ? "لا يوجد" : "None"} /> : <div className="fix">{a.current === null ? (ar ? "لم يُقيَّم" : "Not rated") : f1(a.current)}</div>}
              <Seg name={`tgt_${a.id}`} cls="t" from={1} value={a.target} label={`${a.name[lang]}: ${ar ? "المستهدف" : "target"}`} none="" />
              <Seg name={`imp_${a.id}`} cls="m" from={1} value={a.importance} label={`${a.name[lang]}: ${ar ? "الأهمية" : "importance"}`} none="" />
            </div>
          ))}
          <button className="mq-btn ghost sm" style={{ marginTop: 14 }} name="go" value="save">{ar ? "احسب الفجوات" : "Calculate gaps"}</button>
        </div>
      )}
      <div className="mq-card sm">
        <div><b>{f1(cur)}</b>{ar ? "النضج الحالي" : "Current maturity"}</div><u>{ar ? "←" : "→"}</u><div className="t"><b>{f1(tgt)}</b>{ar ? `المستهدف نهاية ${r.year}` : `Target, end of ${r.year}`}</div>
        <p>{ar ? "من 5. " : "Out of 5. "}{top.length > 0 ? <>{ar ? "الأولوية الأعلى: " : "Top priorities: "}<strong>{top.map((g) => g.name[lang]).join(ar ? "، " : ", ")}</strong>.</> : ar ? "لا توجد فجوات محسوبة بعد." : "No gaps calculated yet."}</p>
      </div>
      <div className="mq-card">
        <div className="gr gh"><span>{ar ? "القدرة" : "Capability"}</span><span className="ax">{[1, 2, 3, 4, 5].map((n) => <i key={n}>{n}</i>)}</span><span>{ar ? "الفجوة" : "Gap"}</span><span>{ar ? "الأهمية" : "Importance"}</span><span>{ar ? "الأولوية" : "Priority"}</span></div>
        {gaps.map((g, n) => (
          <div key={g.id} className="gr">
            <span className="mq-lbl"><i className="mq-sq" style={{ background: g.color }}>{n + 1}</i>{g.name[lang]}</span>
            <span className="tk">
              {g.current !== null && <i className="cu" style={{ width: `${g.current * 20}%` }} />}
              {g.gap ? <i className="gp" style={{ ...pos(g.current!), width: `${g.gap * 20}%` }} /> : null}
              {g.current === null && <em className="na">{ar ? "لم يُقيَّم" : "Not rated"}</em>}
            </span>
            <b>{f1(g.current)} {ar ? "←" : "→"} {f1(g.target)}</b><span>{f1(g.importance)}</span><span className={`pr ${g.priority}`}>{PRIORITY[g.priority][lang]}</span>
          </div>
        ))}
        <div className="mq-lg"><span><i style={{ background: "#382E68" }} />{ar ? "المستوى الحالي" : "Current level"}</span><span><i style={{ background: "#BFD9F6" }} />{ar ? "الفجوة حتى المستهدف" : "Gap to target"}</span>
          {!typed && !missing && <Link href={`/ai-maturity/${r.sourceId}/entry?cap=1${ar ? "&lang=ar" : ""}`}>{ar ? "تعديل التقييم" : "Edit the assessment"}</Link>}</div>
      </div>
      <Bar lang={lang} next="initiatives" saved={saved} />
    </form>
  );
}
