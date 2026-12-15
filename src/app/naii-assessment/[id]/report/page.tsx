import { compute, evidenceList, fmt, levelOf } from "@/lib/naii/scoring";
import { getAssessment, loadAnswers } from "@/lib/naii/store";
import { Header, LevelChip } from "@/components/naii/ui";
import PrintButton from "@/components/naii/PrintButton";

export const dynamic = "force-dynamic";

// Detailed report: every pillar, axis, domain and question with its level, evidence and notes.
export default async function Report({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  const a = getAssessment(id)!;
  const ans = loadAnswers(id);
  const r = compute(ans);
  const l = levelOf(r.overall);
  return (
    <>
      <Header title="التقرير التفصيلي"><PrintButton /></Header>
      <div className="nr-cover">
        <div><span>الجهة</span><b>{a.entity}</b></div>
        <div><span>الدورة</span><b>{a.cycle || "—"}</b></div>
        <div><span>تاريخ التقرير</span><b className="num">{a.updatedAt.slice(0, 10)}</b></div>
        <div><span>النتيجة الإجمالية</span><b className="num">{r.overall === null ? "—" : fmt(r.overall) + "%"}</b></div>
        <div><span>مستوى التبنّي</span><b style={{ color: l?.color }}>{l ? `${l.level} · ${l.name}` : "—"}</b></div>
      </div>
      {r.pillars.map((p) => (
        <section key={p.name} className="nr-pillar">
          <h2 className="nr-ph">ركيزة {p.name} <span className="num">{p.pct === null ? "—" : fmt(p.pct) + "%"}</span><LevelChip pct={p.pct} short /></h2>
          {p.axes.map((A) => (
            <div key={A.name} className="nr-axis">
              <h3>محور {A.name} <span className="num">{A.pct === null ? "—" : fmt(A.pct) + "%"}</span></h3>
              {A.domains.map((d) => (
                <div key={d.code} className="nr-dom">
                  <div className="nr-dom-h"><b>{d.code} · {d.name}</b><span className="num">{d.pct === null ? "—" : fmt(d.pct) + "%"}</span><LevelChip pct={d.pct} short /></div>
                  {d.questions.map((q) => {
                    const lv = q.score === null ? null : q.levels.find((x) => x.level === q.score);
                    const evs = evidenceList(ans.get(q.code));
                    return (
                      <div key={q.code} className="nr-q">
                        <div className="nr-q-t"><span className="n-tag num">{q.code}</span>{q.text}</div>
                        <div className="nr-q-g">
                          <div><span>المستوى</span><b className="nr-sc">{q.score ?? "—"}</b><small>{lv?.description ?? "لم يُقيَّم"}</small></div>
                          <div><span>الأدلة ({evs.length})</span>{evs.length ? <ul>{evs.map((e, i) => <li key={i}>{e}</li>)}</ul> : <small>—</small>}</div>
                          <div><span>الوضع الحالي</span><small>{q.currentState || "—"}</small><span style={{ marginTop: 6 }}>المالك</span><small>{q.owner || "—"}</small></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          ))}
        </section>
      ))}
    </>
  );
}
