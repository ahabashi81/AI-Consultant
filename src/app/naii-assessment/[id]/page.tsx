import Link from "next/link";
import { compute, fmt, levelOf, levels } from "@/lib/naii/scoring";
import { loadAnswers } from "@/lib/naii/store";
import { Bar, Header, LevelChip, PctBar, Radar, Ring, Scale } from "@/components/naii/ui";
import PrintButton from "@/components/naii/PrintButton";

export const dynamic = "force-dynamic";

export default async function General({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  const r = compute(loadAnswers(id));
  const cur = levelOf(r.overall);
  const next = cur ? levels.find((l) => l.level === cur.level + 1) : levels[1];
  const scored = r.domains.filter((d) => d.pct !== null).sort((a, b) => (b.pct as number) - (a.pct as number));
  const base = `/naii-assessment/${id}`;
  return (
    <>
      <Header title="التقييم العام"><PrintButton /><Link className="n-btn" href={`${base}/report`}>التقرير التفصيلي</Link><Link className="n-btn p" href={`${base}/executive`}>التقرير التنفيذي</Link></Header>
      {r.answered === 0 && <div className="n-alert" style={{ marginBottom: 14 }}>لم تُدخل أي إجابة بعد. <Link href={`${base}/entry`}><b>ابدأ الإدخال</b></Link></div>}
      <div className="n-grid" style={{ gridTemplateColumns: "320px 1fr" }}>
        <div className="n-card" style={{ textAlign: "center" }}>
          <Ring pct={r.overall} />
          <div style={{ margin: "8px 0 6px" }}><LevelChip pct={r.overall} /></div>
          {next && r.overall !== null && <div className="small muted">تحتاج الجهة إلى <b style={{ color: "var(--navy)" }}>{fmt(next.minPct - r.overall)} نقطة</b> للانتقال إلى «{next.name}»</div>}
          <div style={{ display: "flex", justifyContent: "space-around", marginTop: 16, borderTop: "1px solid var(--nline)", paddingTop: 14 }}>
            <div><div className="num" style={{ fontSize: 20, fontWeight: 700, color: "var(--navy)" }}>{r.answered}/{r.total}</div><div className="small muted">سؤالاً مُجاباً</div></div>
            <div><div style={{ fontSize: 20, fontWeight: 700, color: "var(--navy)" }}>{r.evidenceCount}</div><div className="small muted">دليلاً مرتبطاً</div></div>
            <div><div style={{ fontSize: 20, fontWeight: 700, color: "#E9853A" }}>{r.evidenceGaps}</div><div className="small muted">درجات تحتاج دليلاً</div></div>
          </div>
        </div>
        <div className="n-card">
          <h2>موقع الجهة على مستويات تبنّي المؤشر</h2>
          <Scale pct={r.overall} />
          <div className="n-grid" style={{ gridTemplateColumns: "repeat(3,1fr)", marginTop: 16 }}>
            {r.pillars.map((p) => (
              <div key={p.name} style={{ border: "1px solid var(--nline)", borderRadius: 12, padding: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}><b style={{ color: "var(--navy)" }}>ركيزة {p.name}</b><LevelChip pct={p.pct} short /></div>
                <div className="num" style={{ fontSize: 24, fontWeight: 700, margin: "4px 0" }}>{p.pct === null ? "—" : fmt(p.pct) + "%"}</div>
                <Bar pct={p.pct} /><div className="small muted" style={{ marginTop: 4 }}>{p.axes.map((a) => a.name).join(" · ")}</div>
              </div>))}
          </div>
        </div>
      </div>
      <div className="n-grid" style={{ gridTemplateColumns: "440px 1fr", marginTop: 16 }}>
        <div className="n-card"><h2>المحاور السبعة مقابل حد «{next?.name ?? cur?.name}» ({next?.minPct ?? cur?.minPct ?? 0}%)</h2>
          <div style={{ display: "flex", justifyContent: "center" }}><Radar items={r.axes.map((a) => ({ name: a.name, pct: a.pct }))} target={next?.minPct ?? cur?.minPct ?? 0} /></div>
          <div className="small muted" style={{ textAlign: "center" }}><span style={{ color: "#7030A0" }}>━</span> الوضع الحالي &nbsp; <span style={{ color: "#4F97D3" }}>┅</span> حد المستوى التالي</div></div>
        <div className="n-card"><h2>نتائج المحاور</h2>
          <table><thead><tr><th>المحور</th><th>الركيزة</th><th style={{ width: "34%" }}>النسبة</th><th>المستوى</th><th>المجالات</th></tr></thead>
            <tbody>{r.axes.map((a) => <tr key={a.name}><td><b>{a.name}</b></td><td className="muted">{a.pillar}</td><td><PctBar pct={a.pct} /></td><td><LevelChip pct={a.pct} short /></td><td className="muted">{a.domains.length}</td></tr>)}</tbody></table>
          {scored.length > 0 && <div className="n-grid" style={{ gridTemplateColumns: "1fr 1fr", marginTop: 16 }}>
            <div style={{ background: "#F3FAEE", borderRadius: 12, padding: 14 }}><b style={{ color: "#3E7F2E" }}>أعلى المجالات</b>
              {scored.slice(0, 3).map((d) => <div key={d.code} style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}><span>{d.name} <span className="n-tag">{d.axis}</span></span><b className="num">{fmt(d.pct)}%</b></div>)}</div>
            <div style={{ background: "#FDF0EC", borderRadius: 12, padding: 14 }}><b style={{ color: "#B23F29" }}>أكبر الفجوات</b>
              {scored.slice(-3).reverse().map((d) => <div key={d.code} style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}><span>{d.name} <span className="n-tag">{d.axis}</span></span><b className="num">{fmt(d.pct)}%</b></div>)}</div>
          </div>}
        </div>
      </div>
      <div className="n-top" style={{ marginTop: 26 }}><h1>التقييم التفصيلي</h1></div>
      <div className="n-grid" style={{ gridTemplateColumns: "repeat(7,1fr)", marginBottom: 16 }}>
        {r.axes.map((a) => { const l = levelOf(a.pct); return (
          <div key={a.name} className="n-card" style={{ padding: "12px 14px", borderTop: `4px solid ${l?.color ?? "#ccc"}` }}>
            <div className="small muted">{a.pillar}</div><b style={{ color: "var(--navy)" }}>{a.name}</b>
            <div className="num" style={{ fontSize: 22, fontWeight: 700 }}>{a.pct === null ? "—" : fmt(a.pct) + "%"}</div>
            <div className="small" style={{ color: l?.color, fontWeight: 700 }}>{l ? `${l.level} · ${l.name}` : "غير مقيّم"}</div></div>); })}
      </div>
      <div className="n-card" style={{ padding: 0, overflow: "hidden" }}>
        <table>
          <thead><tr><th style={{ paddingRight: 20 }}>المحور</th><th>المجال</th><th>درجات الأسئلة</th><th style={{ width: "22%" }}>النسبة</th><th>المستوى</th><th>الأدلة</th><th>أبرز ملاحظة</th></tr></thead>
          <tbody>
            {r.axes.map((A) => A.domains.map((d, i) => {
              const low = [...d.questions].filter((q) => q.score !== null).sort((x, y) => (x.score as number) - (y.score as number))[0];
              return (
                <tr key={d.code}>
                  {i === 0 && <td rowSpan={A.domains.length} style={{ paddingRight: 20, borderLeft: "1px solid var(--nline)", background: "#FAF9FD" }}><b style={{ color: "var(--navy)" }}>{A.name}</b><div className="small muted">{A.pillar}</div></td>}
                  <td><Link href={`${base}/entry#${d.code}`}><b>{d.name}</b></Link><div className="small muted num">{d.answered}/{d.total}</div></td>
                  <td>{d.questions.map((q) => <span key={q.code} className="n-tag" style={{ marginLeft: 4, display: "inline-block", marginBottom: 3 }} title={q.text}>{q.code}: <b>{q.score ?? "—"}</b></span>)}</td>
                  <td><PctBar pct={d.pct} /></td>
                  <td><LevelChip pct={d.pct} short /></td>
                  <td>{d.evidenceGaps > 0 ? <span className="n-chip r">{d.evidenceGaps} بلا دليل</span> : d.answered ? <span className="n-chip g">مكتملة</span> : <span className="n-chip n">—</span>}</td>
                  <td className="small muted" style={{ maxWidth: 260 }}>{low?.currentState || "—"}</td>
                </tr>);
            }))}
          </tbody>
        </table>
      </div>
      <div className="n-note">طريقة الاحتساب: مستوى كل سؤال من أسئلة الملحق (0–5) ÷ 5، ثم متوسط للمجال، ثم المحور، ثم الركيزة، ثم النتيجة الإجمالية، وتُطابق النسبة مع نطاقات مستويات التبني الستة. الأسئلة غير المجابة لا تدخل في المتوسط. النتائج استرشادية وليست درجة NAII رسمية.</div>
    </>
  );
}
