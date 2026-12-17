import Link from "next/link";
import { notFound } from "next/navigation";
import { CAPS, NOT_EXIST, UI, type Lang } from "@/lib/maturity/model";
import { getM, loadM } from "@/lib/maturity/store";
import { saveMAction } from "../../actions";

export const dynamic = "force-dynamic";
const NA = { ar: "لا يوجد", en: "None" };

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
      <div className="mq-crumb"><Link href={!en ? "/ai-maturity?lang=ar" : "/ai-maturity"}>{t.title}</Link> › {m.entity} {m.cycle && `· ${m.cycle}`} · {t.progress}: {allDone} / {total}
        <Link className="mq-lang" style={{ marginInlineStart: 12 }} href={`/ai-maturity/${id}/entry?cap=${capN}${!en ? "" : "&lang=ar"}`}>{t.switch}</Link></div>
      <div className="mq-entry">
        <div className="mq-card mq-side">
          {CAPS.map((c) => (
            <Link key={c.id} href={`/ai-maturity/${id}/entry?cap=${c.id}${lq}`} className={"mq-sd" + (c.id === capN ? " on" : "")}>
              <i className="mq-sq" style={{ background: c.color }}>{c.id}</i>{c.name[lang]}<small>{done(c.activities.map((x) => x.code))}/{c.activities.length}</small>
            </Link>
          ))}
        </div>
        <form action={saveMAction.bind(null, id, capN)} className="mq-card">
          <input type="hidden" name="lang" value={lang} />
          <h2><i className="mq-sq" style={{ background: cap.color, display: "inline-grid", marginInlineEnd: 8 }}>{cap.id}</i>{cap.name[lang]}</h2>
          <p className="mq-sub">{cap.desc[lang]} {t.entryHelp}</p>
          <div className="mq-tip">{t.scale}</div>
          <div className="mq-grid mq-gh">
            <div />
            <div className="h c">{t.current}</div><div className="h t">{t.target}</div><div className="h m">{t.importance}</div>
          </div>
          {cap.activities.map((x) => {
            const v = ans.get(x.code);
            const seg = (name: string, cls: string, vals: number[], cur: number | null | undefined, label: string) => (
              <div className={`mq-seg ${cls}`} role="radiogroup" aria-label={`${x[lang]}: ${label}`}>
                {vals.map((n) => (
                  <label key={n} title={n === 0 ? NOT_EXIST[lang] : `${label} ${n}`}>
                    <input type="radio" name={`${name}_${x.code}`} value={n} defaultChecked={cur === n} />
                    <span>{n === 0 ? NA[lang] : n}</span>
                  </label>
                ))}
              </div>
            );
            return (
              <div key={x.code} className="mq-grid mq-gr">
                <div className="act"><input type="hidden" name="code" value={x.code} />{x[lang]}</div>
                {seg("cur", "c", [0, ...nums], v?.current, t.current)}
                {seg("tgt", "t", nums, v?.target, t.target)}
                {seg("imp", "m", nums, v?.importance, t.importance)}
              </div>
            );
          })}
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
