import Link from "next/link";
import { notFound } from "next/navigation";
import { LEVELS, UI, computeMaturity, f1, levelOf, type Lang } from "@/lib/maturity/model";
import { getM, loadM } from "@/lib/maturity/store";
import GapBar from "@/components/maturity/GapBar";

export const dynamic = "force-dynamic";

export default async function ResultsM({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ lang?: string }> }) {
  const id = Number((await params).id);
  const m = getM(id); if (!m) notFound();
  const lang: Lang = (await searchParams).lang === "ar" ? "ar" : "en";
  const t = UI[lang], en = lang === "en";
  const r = computeMaturity(loadM(id));
  const lv = levelOf(r.current);
  const legend = <div className="mq-lg"><span><i style={{ background: "#382E68" }} />{t.current}</span><span><i style={{ background: "#4A9BE8" }} />{t.target}</span><span><i style={{ background: "#E9853A" }} />{t.gap} · {t.bigGap}</span></div>;
  return (
    <div dir={en ? "ltr" : "rtl"}>
      <div className="mq-crumb mq-noprint"><Link href={!en ? "/ai-maturity?lang=ar" : "/ai-maturity"}>{t.title}</Link> › {m.entity}
        <Link className="mq-lang" style={{ marginInlineStart: 12 }} href={`/ai-maturity/${id}${!en ? "" : "?lang=ar"}`}>{t.switch}</Link>
        <Link className="mq-lang" style={{ marginInlineStart: 6 }} href={`/ai-maturity/${id}/entry?cap=1${!en ? "&lang=ar" : ""}`}>{t.edit}</Link></div>

      <div className="mq-card">
        <h2>{t.overall}: {m.entity}</h2>
        <p className="mq-sub">{t.overallSub} {lv && <>{t.curLevel}: <b style={{ color: lv.color }}>{lv.name[lang]}</b>.</>} {r.answered}/{r.total} {t.answered}.</p>
        <div className="mq-overall">
          <div className="mq-ring"><div><b>{f1(r.gap)}</b><span>{t.overallGap}</span></div></div>
          <div>
            <div className="mq-row sm"><div className="mq-lbl">{t.current}</div><GapBar current={r.current} target={r.target} /></div>
            {legend}
          </div>
        </div>
      </div>

      <div className="mq-card">
        <h2>{t.byCap}</h2>
        <p className="mq-sub">{t.byCapSub}</p>
        <div className="mq-lh">{LEVELS.map((l) => <div key={l.level} style={{ "--c": l.color } as React.CSSProperties}><b>{l.level}</b>{l.name[lang]}</div>)}</div>
        {r.caps.map((c) => (
          <div key={c.cap.id} className="mq-row">
            <div className="mq-lbl"><i className="mq-sq" style={{ background: c.cap.color }}>{c.cap.id}</i>{c.cap.name[lang]}</div>
            <GapBar current={c.current} target={c.target} />
          </div>
        ))}
        {legend}
      </div>

      {r.caps.map((c) => (
        <div key={c.cap.id} className="mq-card">
          <h2>{t.capability}: {c.cap.name[lang]}</h2>
          <div className="mq-cap">
            <div className="d"><b>{c.cap.name[lang]}</b><p>{c.cap.desc[lang]}</p></div>
            <div className="mq-k" style={{ background: "#382E68", color: "#fff" }}><div><b>{f1(c.current)}</b>{t.current}</div></div>
            <div className="mq-k" style={{ background: "#DCE9FB", color: "#1F4E8C" }}><div><b>{f1(c.target)}</b>{t.target}</div></div>
            <div className="mq-k" style={{ background: "#FDE3DA", color: "#C0462B" }}><div><b>{f1(c.gap)}</b>{t.gap}</div></div>
          </div>
          {c.current === null ? <p className="mq-sub" style={{ marginTop: 12 }}>{t.noData}</p> : (
            <div className="mq-recs">
              <div><h3>{t.foundational}</h3>{c.cap.foundational.map((x) => <div key={x.en} className="mq-rc"><b>{x[lang]}</b><span>{x.svc[lang]}</span></div>)}</div>
              <div><h3>{t.progressive}</h3>{c.cap.progressive.map((x) => <div key={x.en} className="mq-rc"><b>{x[lang]}</b><span>{x.svc[lang]}</span></div>)}</div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
