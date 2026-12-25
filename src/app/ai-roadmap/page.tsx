import Link from "next/link";
import { SECTORS, type Lang } from "@/lib/roadmap/library";
import { f1, money, overall, summarize } from "@/lib/roadmap/model";
import { listR, loadAll } from "@/lib/roadmap/store";
import { TITLE } from "@/components/roadmap/ui";
import DeleteButton from "@/components/roadmap/DeleteButton";

export const dynamic = "force-dynamic";

export default async function RoadmapHome({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const lang: Lang = (await searchParams).lang === "ar" ? "ar" : "en", ar = lang === "ar", q = ar ? "?lang=ar" : "";
  const saved = listR().map((r) => { const a = loadAll(r); return { r, cur: overall(a.axes, "current"), tgt: overall(a.axes, "target"), s: summarize(a.items) }; });
  const how = ar
    ? ["الجهة وأهدافها وميزانيتها", "الفجوات من التقييم مباشرة", "مبادرات مقترحة لكل فجوة", "ترتيب حسب الأثر والجهد", "توزيع على أرباع السنة", "تقرير من صفحة واحدة"]
    : ["The entity, its goals and budget", "Gaps, straight from the assessment", "Suggested initiatives for each gap", "Ranking by impact and effort", "Spread over the four quarters", "A one-page report"];
  return (
    <div dir={ar ? "rtl" : "ltr"} lang={lang}>
      <div className="mq-card mq-hero one">
        <div>
          <div className="mq-top"><span className="mq-eb">{ar ? "نبيه · وحدة استشارات الذكاء الاصطناعي" : "Nabeh · AI Consulting Unit"}</span><Link className="mq-lang" href={ar ? "/ai-roadmap" : "/ai-roadmap?lang=ar"}>{ar ? "English" : "عربي"}</Link></div>
          <h1>{TITLE[lang]}</h1>
          <p className="mq-sub big">{ar ? "تحوّل نتائج التقييم إلى خارطة سنوية واضحة: ماذا ننفذ، ومتى، ومن المسؤول، وكم التكلفة. لأي جهة حكومية أو خاصة." : "Turns assessment results into a clear one-year roadmap: what to do, when, who owns it and what it costs. For any government or private entity."}</p>
          <div className="mq-how six">{how.map((h, i) => <div key={h}><b>{i + 1}</b>{h}</div>)}</div>
          <Link className="mq-btn" href={`/ai-roadmap/new${q}`}>{ar ? "خارطة جديدة ←" : "New roadmap →"}</Link>
        </div>
      </div>
      {saved.length > 0 && <>
        <h2 style={{ marginTop: 22 }}>{ar ? "الخرائط السابقة" : "Previous roadmaps"}</h2>
        <div className="mq-saved" style={{ marginTop: 10 }}>
          {saved.map(({ r, cur, tgt, s }) => (
            <div key={r.id} className="mq-sv" style={{ "--c": "#6A55E8" } as React.CSSProperties}>
              <div className="mq-sv-h"><div><b>{r.entity}</b><span>{SECTORS.find((x) => x.key === r.sector)?.name[lang]}</span></div><div className="mq-sv-n">{r.year}</div></div>
              <div className="mq-meta" style={{ marginTop: 8 }}>{ar ? "النضج" : "Maturity"} {f1(cur)} {ar ? "←" : "→"} {f1(tgt)} · {s.thisYear.length} {ar ? "مبادرة" : "initiatives"}{s.total > 0 && ` · ${money(s.total, lang)} ${ar ? "ريال" : "SAR"}`} · {r.updatedAt.slice(0, 10)}</div>
              <div className="mq-links"><Link href={`/ai-roadmap/${r.id}/profile${q}`}>{ar ? "تعديل" : "Edit"}</Link><Link href={`/ai-roadmap/${r.id}/plan${q}`}>{ar ? "الخارطة" : "Roadmap"}</Link><Link className="p" href={`/ai-roadmap/${r.id}/report${q}`}>{ar ? "التقرير" : "Report"}</Link>
                <DeleteButton id={r.id} label={ar ? "حذف" : "Delete"} ask={ar ? `حذف خارطة "${r.entity}" نهائيًا؟` : `Delete the roadmap for "${r.entity}" for good?`} /></div>
            </div>
          ))}
        </div>
      </>}
    </div>
  );
}
