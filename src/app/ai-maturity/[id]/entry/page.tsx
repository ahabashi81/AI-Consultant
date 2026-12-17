import Link from "next/link";
import { notFound } from "next/navigation";
import { CAPS, NOT_EXIST, UI, type Lang } from "@/lib/maturity/model";
import { getM, loadM } from "@/lib/maturity/store";
import { saveMAction } from "../../actions";

export const dynamic = "force-dynamic";

export default async function EntryM({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ lang?: string; cap?: string; saved?: string }> }) {
  const id = Number((await params).id), sp = await searchParams;
  const m = getM(id); if (!m) notFound();
  const lang: Lang = sp.lang === "ar" ? "ar" : "en";
  const t = UI[lang], en = lang === "en", lq = !en ? "&lang=ar" : "";
  const capN = Math.min(CAPS.length, Math.max(1, Number(sp.cap) || 1));
  const cap = CAPS[capN - 1], ans = loadM(id);
  const done = (codes: string[]) => codes.filter((c) => ans.get(c)?.current != null).length;
  const total = CAPS.reduce((s, c) => s + c.activities.length, 0);
  const allDone = done(CAPS.flatMap((c) => c.activities.map((x) => x.code)));
  const nums = [1, 2, 3, 4, 5];
  return (
    <div dir={en ? "ltr" : "rtl"}>
      <div className="mq-crumb"><Link href={!en ? "/ai-maturity?lang=ar" : "/ai-maturity"}>{t.title}</Link> › {m.entity} {m.cycle && `· ${m.cycle}`}
        <Link className="mq-lang" style={{ marginInlineStart: 12 }} href={`/ai-maturity/${id}/entry?cap=${capN}${!en ? "" : "&lang=ar"}`}>{t.switch}</Link></div>
      <div className="mq-entry">
        <div className="mq-card mq-side">
          <div style={{ fontWeight: 800, marginBottom: 8 }}>{t.caps}</div>
          {CAPS.map((c) => (
            <Link key={c.id} href={`/ai-maturity/${id}/entry?cap=${c.id}${lq}`} className={"mq-sd" + (c.id === capN ? " on" : "")}>
              <i className="mq-sq" style={{ background: c.color }}>{c.id}</i>{c.name[lang]}<small>{done(c.activities.map((x) => x.code))}/{c.activities.length}</small>
            </Link>
          ))}
          <div className="mq-meta" style={{ marginTop: 12 }}>{t.progress}: {allDone} / {total}</div>
        </div>
        <form action={saveMAction.bind(null, id, capN)} className="mq-card">
          <input type="hidden" name="lang" value={lang} />
          <h2><i className="mq-sq" style={{ background: cap.color, display: "inline-grid", marginInlineEnd: 8 }}>{cap.id}</i>{cap.name[lang]}</h2>
          <p className="mq-sub">{cap.desc[lang]} {t.entryHelp}</p>
          <div className="mq-tip">{t.scale}</div>
          <table className="mq-tbl">
            <thead>
              <tr><th></th><th className="g" colSpan={6}>{t.current}</th><th className="sep"></th><th className="g" colSpan={5}>{t.target}</th><th className="sep"></th><th className="g" colSpan={5}>{t.importance}</th></tr>
              <tr><th></th><th>{NOT_EXIST[lang]}</th>{nums.map((n) => <th key={n}>{n}</th>)}<th className="sep"></th>{nums.map((n) => <th key={n}>{n}</th>)}<th className="sep"></th>{nums.map((n) => <th key={n}>{n}</th>)}</tr>
            </thead>
            <tbody>
              {cap.activities.map((x) => {
                const v = ans.get(x.code);
                return (
                  <tr key={x.code}>
                    <td className="act"><input type="hidden" name="code" value={x.code} />{x[lang]}</td>
                    {[0, ...nums].map((n) => <td key={n}><input type="radio" name={`cur_${x.code}`} value={n} defaultChecked={v?.current === n} aria-label={`${t.current} ${n}`} /></td>)}
                    <td className="sep"></td>
                    {nums.map((n) => <td key={n}><input className="t" type="radio" name={`tgt_${x.code}`} value={n} defaultChecked={v?.target === n} aria-label={`${t.target} ${n}`} /></td>)}
                    <td className="sep"></td>
                    {nums.map((n) => <td key={n}><input className="m" type="radio" name={`imp_${x.code}`} value={n} defaultChecked={v?.importance === n} aria-label={`${t.importance} ${n}`} /></td>)}
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="mq-bar">
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <button className="mq-btn ghost" name="go" value="save">{t.save}</button>
              {sp.saved && <span className="mq-ok">{t.saved}</span>}
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              {capN < CAPS.length && <button className="mq-btn ghost" name="go" value="next">{t.next}: {CAPS[capN].name[lang]} {en ? "→" : "←"}</button>}
              <button className="mq-btn" name="go" value="results">{t.showResults} {en ? "→" : "←"}</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
