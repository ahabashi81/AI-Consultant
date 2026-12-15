import { compute, fmt, levelOf, levels } from "@/lib/naii/scoring";
import { getAssessment, loadAnswers } from "@/lib/naii/store";
import { Header, Ring, Scale } from "@/components/naii/ui";
import PrintButton from "@/components/naii/PrintButton";

export const dynamic = "force-dynamic";

// Executive report: one page for leadership. Next steps come from the annex description of the next level.
export default async function Executive({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  const a = getAssessment(id)!;
  const r = compute(loadAnswers(id));
  const cur = levelOf(r.overall);
  const next = cur ? levels.find((l) => l.level === cur.level + 1) : levels[1];
  const scored = r.domains.filter((d) => d.pct !== null).sort((x, y) => (y.pct as number) - (x.pct as number));
  const top = scored.slice(0, 3), gaps = scored.slice(-3).reverse();
  const steps = gaps.map((d) => {
    const q = [...d.questions].filter((x) => x.score !== null).sort((x, y) => (x.score as number) - (y.score as number))[0];
    const to = q ? q.levels.find((x) => x.level === Math.min(5, (q.score as number) + 1)) : null;
    return { d, q, to };
  });
  return (
    <>
      <Header title="التقرير التنفيذي"><PrintButton /></Header>
      <div className="ne">
        <div className="ne-hero">
          <div className="ne-id"><span>الجهة</span><b>{a.entity}</b><small>{a.cycle ? `دورة ${a.cycle} · ` : ""}<bdi>{a.updatedAt.slice(0, 10)}</bdi></small></div>
          <div className="ne-ring"><Ring pct={r.overall} size={150} /></div>
          <div className="ne-lv"><span>مستوى التبنّي</span><b style={{ color: cur?.color }}>{cur ? `${cur.level} · ${cur.name}` : "—"}</b>
            <small>{cur?.description}</small>
            {next && r.overall !== null && <em>المستهدف التالي: «{next.name}» عند {next.minPct}% (يتبقى {fmt(next.minPct - r.overall)} نقطة)</em>}
          </div>
        </div>
        <Scale pct={r.overall} />
        <div className="ne-pillars">
          {r.pillars.map((p) => { const l = levelOf(p.pct); return (
            <div key={p.name} style={{ "--lc": l?.color ?? "#ccc" } as React.CSSProperties}><span>ركيزة {p.name}</span><b className="num">{p.pct === null ? "—" : fmt(p.pct) + "%"}</b><small>{l ? `${l.level} · ${l.name}` : "—"}</small></div>); })}
        </div>
        <div className="ne-axes">
          <h3>المحاور السبعة</h3>
          {r.axes.map((x) => { const l = levelOf(x.pct); return (
            <div key={x.name} className="ne-ax"><span>{x.name}</span><div><i style={{ width: `${Math.max(x.pct ?? 0, 1.5)}%`, background: l?.color ?? "#ccc" }} /></div><b className="num">{x.pct === null ? "—" : fmt(x.pct) + "%"}</b></div>); })}
        </div>
        <div className="ne-two">
          <div className="ne-box ne-good"><h3>نقاط القوة</h3>{top.map((d) => <div key={d.code}><span>{d.name}<small>{d.axis}</small></span><b className="num">{fmt(d.pct)}%</b></div>)}</div>
          <div className="ne-box ne-bad"><h3>أكبر الفجوات</h3>{gaps.map((d) => <div key={d.code}><span>{d.name}<small>{d.axis}</small></span><b className="num">{fmt(d.pct)}%</b></div>)}</div>
        </div>
        <div className="ne-steps">
          <h3>الخطوات التالية المقترحة</h3>
          {steps.length === 0 && <p className="nx-muted">أدخل الإجابات لعرض الخطوات.</p>}
          {steps.map(({ d, q, to }, i) => (
            <div key={d.code} className="ne-step"><em>{i + 1}</em><div><b>{d.name}: من المستوى {q?.score ?? 0} إلى {to?.level ?? 1}</b><small>{to?.description ?? "—"}</small></div></div>
          ))}
        </div>
        <div className="n-note">نتائج استرشادية مبنية على أسئلة ملحق المؤشر الوطني للذكاء الاصطناعي (سدايا، مايو 2025)، وليست درجة NAII رسمية.</div>
      </div>
    </>
  );
}
