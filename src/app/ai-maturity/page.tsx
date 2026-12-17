import Link from "next/link";
import { CAPS, LEVELS, UI, computeMaturity, f1, levelOf, type Lang } from "@/lib/maturity/model";
import { listM, loadM } from "@/lib/maturity/store";
import Wheel from "@/components/maturity/Wheel";

export const dynamic = "force-dynamic";

export default async function MaturityIntro({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const lang: Lang = (await searchParams).lang === "ar" ? "ar" : "en";
  const t = UI[lang], en = lang === "en", q = !en ? "?lang=ar" : "";
  const saved = listM().map((x) => ({ ...x, r: computeMaturity(loadM(x.id)) }));
  return (
    <div dir={en ? "ltr" : "rtl"}>
      <div className="mq-card mq-hero">
        <div>
          <div className="mq-top"><span className="mq-eb">{t.eyebrow}</span><Link className="mq-lang" href={!en ? "/ai-maturity" : "/ai-maturity?lang=ar"}>{t.switch}</Link></div>
          <h1>{t.title}</h1>
          <p className="mq-sub" style={{ fontSize: 14 }}>{t.lead}</p>
          <div className="mq-how">{t.how.map((h, i) => <div key={i}><b>{i + 1}</b>{h}</div>)}</div>
          <div style={{ fontWeight: 800 }}>{t.levels}</div>
          <div className="mq-lvs">
            {LEVELS.map((l) => <div key={l.level} className="mq-lv" style={{ "--c": l.color } as React.CSSProperties}><div><b>{l.level}</b>{l.name[lang]}</div><p>{l.desc[lang]}</p></div>)}
          </div>
          <Link className="mq-btn" style={{ marginTop: 16 }} href={`/ai-maturity/new${q}`}>{t.start} {en ? "→" : "←"}</Link>
        </div>
        <Wheel lang={lang} center={t.center} />
      </div>

      {saved.length > 0 && (
        <div style={{ marginTop: 22 }}>
          <h2>{t.prev}</h2>
          <div className="mq-saved" style={{ marginTop: 10 }}>
            {saved.map((x) => {
              const lv = levelOf(x.r.current);
              return (
                <div key={x.id} className="mq-sv" style={{ "--c": lv?.color ?? "#C9CCE0" } as React.CSSProperties}>
                  <div className="mq-sv-h"><div><b>{x.entity}</b><span>{x.cycle}</span></div><div className="mq-sv-n">{f1(x.r.current)}<span className="mq-meta"> / 5</span></div></div>
                  <span className="mq-chip">{lv ? lv.name[lang] : "—"}</span>
                  <div className="mq-meta">{x.r.answered}/{x.r.total} {t.answered} · {t.gap} {f1(x.r.gap)} · {x.updatedAt.slice(0, 10)}</div>
                  <div className="mq-links">
                    <Link href={`/ai-maturity/${x.id}/entry?cap=1${!en ? "&lang=ar" : ""}`}>{t.edit}</Link>
                    <Link className="p" href={`/ai-maturity/${x.id}${q}`}>{t.results}</Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      <p className="mq-meta" style={{ marginTop: 18 }}>{CAPS.length} · {CAPS.reduce((s, c) => s + c.activities.length, 0)} {t.activities}</p>
    </div>
  );
}
