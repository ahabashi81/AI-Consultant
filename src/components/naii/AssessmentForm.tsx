import { EVIDENCE_FROM, evidenceList, framework, levels, type AnswerMap } from "@/lib/naii/scoring";

// One page: entity name, then every NAII question with its level, evidence, current state and owner.
export default function AssessmentForm({ action, entity = "", cycle = "", ans, names, saved = false }: {
  action: (form: FormData) => Promise<void>; entity?: string; cycle?: string; ans: AnswerMap; names: string[]; saved?: boolean;
}) {
  const domains = framework.flatMap((p) => p.axes.flatMap((a) => a.domains.map((d) => ({ ...d, axis: a.name, pillar: p.name }))));
  const totalQ = domains.reduce((s, d) => s + d.questions.length, 0);
  const done = domains.reduce((s, d) => s + d.questions.filter((q) => ans.get(q.code)?.score != null).length, 0);
  return (
    <form action={action} className="nf">
      <div className="nf-entity">
        <label className="nf-ent-main"><span>اسم الجهة</span>
          <input type="text" name="entity" list="naii-entities" required defaultValue={entity} placeholder="اكتب اسم الجهة أو اختر من دليل الجهات" /></label>
        <datalist id="naii-entities">{names.map((n) => <option key={n} value={n} />)}</datalist>
        <label className="nf-ent-cycle"><span>الدورة</span><input type="text" name="cycle" defaultValue={cycle} placeholder="2027" /></label>
        <div className="nf-prog"><span>الأسئلة المُجابة</span><b>{done} / {totalQ}</b><div className="n-bar"><i style={{ width: `${(done / totalQ) * 100}%`, background: "var(--purple)" }} /></div></div>
      </div>

      <div className="nf-body">
        <nav className="nf-nav">
          {framework.map((p) => (
            <div key={p.name}>
              <div className="nf-nav-p">{p.name}</div>
              {p.axes.map((a) => (
                <div key={a.name}>
                  <div className="nf-nav-a">{a.name}</div>
                  {a.domains.map((d) => {
                    const n = d.questions.filter((q) => ans.get(q.code)?.score != null).length;
                    return <a key={d.code} href={`#${d.code}`}><span>{d.name}</span><i className={n === d.questions.length ? "ok" : ""}>{n}/{d.questions.length}</i></a>;
                  })}
                </div>
              ))}
            </div>
          ))}
        </nav>

        <div className="nf-qs">
          {domains.map((D, di) => (
            <section key={D.code} id={D.code} className="nf-dom">
              {(di === 0 || domains[di - 1].pillar !== D.pillar) && <div className="nf-pillar">ركيزة {D.pillar}</div>}
              <div className="nf-dom-h"><span className="n-tag num">{D.code}</span><b>{D.axis} › {D.name}</b></div>
              <p className="nf-dom-d">{D.description}</p>
              {D.questions.map((q) => {
                const a = ans.get(q.code); const evs = evidenceList(a);
                const needEv = a?.score != null && a.score >= EVIDENCE_FROM && evs.length === 0;
                return (
                  <div key={q.code} className="nf-q">
                    <input type="hidden" name="qid" value={q.code} />
                    <div className="nf-q-t"><span className="n-tag num">{q.code}</span>{needEv && <span className="n-chip w">يتطلب دليلاً</span>}<div>{q.text}</div></div>
                    <div className="nf-opts">
                      {q.levels.map((o) => { const L = levels.find((l) => l.level === o.level); return (
                        <label key={o.level} className="nf-opt" style={{ "--lc": L?.color } as React.CSSProperties}>
                          <input type="radio" name={`score_${q.code}`} value={o.level} defaultChecked={a?.score === o.level} />
                          <span className="nf-opt-h"><em>{o.level}</em>{L?.name}</span>
                          <span className="nf-opt-d">{o.description}</span>
                        </label>); })}
                      <label className="nf-opt nf-none"><input type="radio" name={`score_${q.code}`} value="" defaultChecked={a?.score == null} /><span className="nf-opt-h">بدون تقييم</span></label>
                    </div>
                    <details className="nf-ev-req"><summary><i>+</i>الأدلة الداعمة المطلوبة لكل مستوى</summary>
                      <table><tbody>{q.levels.map((o) => <tr key={o.level}><td><b>المستوى {o.level}</b></td><td style={{ whiteSpace: "pre-line" }}>{o.evidence || "—"}</td></tr>)}</tbody></table>
                    </details>
                    <div className="nf-fields">
                      <label><span className="n-lbl">الأدلة ({evs.length}) · دليل في كل سطر</span><textarea name={`evidence_${q.code}`} defaultValue={a?.evidence ?? ""} /></label>
                      <label><span className="n-lbl">الوضع الحالي / ملاحظات</span><textarea name={`state_${q.code}`} defaultValue={a?.currentState ?? ""} /></label>
                      <label><span className="n-lbl">مالك الإجابة</span><input type="text" name={`owner_${q.code}`} defaultValue={a?.owner ?? ""} /></label>
                    </div>
                  </div>
                );
              })}
            </section>
          ))}
        </div>
      </div>

      <div className="nf-save">
        <span>{saved ? <b className="nf-ok">✓ تم الحفظ</b> : "احفظ إجاباتك في أي وقت، ثم اعرض النتائج."}</span>
        <div className="nf-btns">
          <button className="nf-btn nf-btn-save" name="go" value="save">حفظ</button>
          <button className="nx-cta nf-btn" name="go" value="results">عرض النتائج ←</button>
        </div>
      </div>
    </form>
  );
}
