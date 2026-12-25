import Image from "next/image";
import { GOALS, type Lang } from "@/lib/roadmap/library";
import { f1, money, overall, summarize } from "@/lib/roadmap/model";
import type { Roadmap, loadAll } from "@/lib/roadmap/store";
import Gantt from "./Gantt";
import { lanes, toBars } from "./chart";

export default function Report({ r, all, lang }: { r: Roadmap; all: ReturnType<typeof loadAll>; lang: Lang }) {
  const ar = lang === "ar", arrow = ar ? "←" : "→", s = summarize(all.items), uses = s.thisYear.filter((x) => x.useCase);
  const goals = [...(JSON.parse(r.goals) as string[]).map((k) => GOALS.find((g) => g.key === k)?.name[lang]), r.otherGoal].filter(Boolean);
  const top = all.gaps.filter((g) => g.gap).slice(0, 3);
  const kpis = [...uses, ...[...s.thisYear].filter((x) => !x.useCase).sort((a, b) => b.score - a.score)].filter((x) => x.kpi[lang]).slice(0, 3);
  const hasCommittee = s.thisYear.some((x) => x.key === "L10" && x.quarter === 1);
  const asks = ar
    ? [r.budget !== null || s.total > 0 ? "اعتماد الخارطة والميزانية" : "اعتماد الخارطة وتحديد الميزانية", "تأكيد مالك لكل مبادرة", hasCommittee ? "تشكيل لجنة الحوكمة" : "إطلاق مبادرات الربع الأول"]
    : [r.budget !== null || s.total > 0 ? "Approve the roadmap and budget" : "Approve the roadmap and set a budget", "Confirm an owner for each initiative", hasCommittee ? "Form the governance committee" : "Launch the first-quarter initiatives"];
  if (!s.thisYear.length) return <p className="warn" style={{ marginTop: 16 }}>{ar ? "لا توجد مبادرات في الخارطة بعد. أكمل الخطوات السابقة أولًا." : "No initiatives in the roadmap yet. Complete the earlier steps first."}</p>;
  return (
    <div className="mq-card rp">
      <div className="tp"><div><span className="mq-eb">{ar ? "ملخص تنفيذي" : "Executive summary"}</span><h1>{ar ? `خارطة طريق الذكاء الاصطناعي ${r.year}` : `AI Roadmap ${r.year}`}</h1><p className="mq-sub big">{r.entity}</p></div><Image src="/nabeh-logo.png" alt="Nabeh" width={118} height={42} /></div>
      <div className="kp">
        <div><b>{f1(overall(all.axes, "current"))} <u>{arrow}</u> {f1(overall(all.axes, "target"))}</b>{ar ? "مستوى النضج من 5" : "Maturity level out of 5"}</div>
        <div><b>{s.thisYear.length}</b>{ar ? "مبادرة" : "Initiatives"}</div>
        <div><b>{uses.length}</b>{ar ? `حالات استخدام في ${r.year}` : `Use cases in ${r.year}`}</div>
        <div><b>{s.total ? money(s.total, lang) : "—"}</b>{s.total ? (ar ? "ريال" : "SAR") : ar ? "التكلفة لم تُحدد بعد" : "Cost not set yet"}{r.budget !== null && (ar ? ` من ميزانية ${money(r.budget, lang)}` : ` of a ${money(r.budget, lang)} budget`)}{s.total > 0 && s.noCost > 0 && (ar ? ` (${s.noCost} بلا تكلفة بعد)` : ` (${s.noCost} not costed yet)`)}</div>
      </div>
      {goals.length > 0 && <p className="gl"><b>{ar ? "أهداف الجهة:" : "Goals:"}</b> {goals.join(" · ")}</p>}
      <Gantt lang={lang} bars={toBars(s.thisYear, r.source, lang).map((b) => ({ ...b, late: false }))} perQuarter={s.perQuarter} {...lanes(lang)} />
      {s.nextYear.length > 0 && <p className="gl" style={{ margin: "14px 0 0" }}><b>{ar ? "للعام التالي:" : "Next year:"}</b> {s.nextYear.map((x) => x.name[lang]).join(" · ")}</p>}
      <div className="g3x bt">
        <div><h3>{ar ? "أهم الفجوات" : "Top gaps"}</h3>{top.length ? top.map((g) => <p key={g.id}><span>{g.name[lang]}</span><b>{f1(g.current)} {arrow} {f1(g.target)}</b></p>) : <p>{ar ? "لا توجد فجوات محسوبة" : "No gaps calculated"}</p>}</div>
        <div><h3>{ar ? "كيف نقيس النجاح" : "How we measure success"}</h3>{kpis.map((x) => <p key={x.key}>{x.kpi[lang]}</p>)}</div>
        <div className="dc"><h3>{ar ? "مطلوب من القيادة الآن" : "Needed from leadership now"}</h3>{asks.map((a, i) => <p key={a}>{i + 1}. {a}</p>)}</div>
      </div>
    </div>
  );
}
