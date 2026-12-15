import Link from "next/link";
import { framework, levels } from "@/lib/naii/scoring";
import { listAssessments } from "@/lib/naii/store";
import { AXIS_EN, DOMAIN_EN, LEVEL_EN, PILLAR_EN, T, type Lang } from "@/lib/naii/i18n";

export const dynamic = "force-dynamic";

const PILLAR_C = ["#263170", "#5F70C8", "#A9B1E4"];
const totalQ = framework.flatMap((p) => p.axes.flatMap((a) => a.domains.flatMap((d) => d.questions))).length;
const nAxes = framework.reduce((s, p) => s + p.axes.length, 0);
const nDomains = framework.reduce((s, p) => s + p.axes.reduce((x, a) => x + a.domains.length, 0), 0);

export default async function NaiiIntro({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const lang: Lang = (await searchParams).lang === "en" ? "en" : "ar";
  const t = T[lang], en = lang === "en";
  const list = listAssessments();
  const nums = [framework.length, nAxes, nDomains, totalQ, levels.length];
  return (
    <div dir={en ? "ltr" : "rtl"} className={en ? "nx nx-en" : "nx"}>
      <header className="nx-hero">
        <div className="nx-hero-top">
          <span className="nx-eyebrow">{t.eyebrow}</span>
          <Link className="nx-lang" href={en ? "/naii-assessment" : "/naii-assessment?lang=en"}>{t.switch}</Link>
        </div>
        <h1>{t.title}</h1>
        <p>{t.lead}</p>
        <div className="nx-stats">{nums.map((n, i) => <div key={i}><b>{n}</b><span>{t.stats[i]}</span></div>)}</div>
        <Link className="nx-cta" href="/naii-assessment/new">{t.start} {en ? "→" : "←"}</Link>
      </header>

      <section className="nx-sec">
        <h2 className="nx-h2">{t.frameTitle}</h2>
        <div className="nx-frame">
          {framework.map((p, pi) => (
            <div key={p.name} className="nx-pillar" style={{ "--pc": PILLAR_C[pi], flex: p.axes.length } as React.CSSProperties}>
              <div className="nx-pillar-h">{en ? PILLAR_EN[p.name] : p.name}</div>
              <div className="nx-axes">
                {p.axes.map((a) => (
                  <div key={a.name} className="nx-axis">
                    <div className="nx-axis-h">{en ? AXIS_EN[a.name] : a.name}</div>
                    <div className="nx-doms">{a.domains.map((d) => <span key={d.code}>{en ? DOMAIN_EN[d.code] : d.name}</span>)}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="nx-sec">
        <h2 className="nx-h2">{t.levelsTitle}</h2>
        <div className="nx-levels">
          {levels.map((l) => (
            <div key={l.level} className="nx-lv" style={{ "--lc": l.color } as React.CSSProperties}>
              <div className="nx-lv-bar" style={{ height: 8 + l.level * 9 }} />
              <div className="nx-lv-n">{l.level}</div>
              <div className="nx-lv-name">{en ? LEVEL_EN[l.level].name : l.name}</div>
              <div className="nx-lv-score">{l.minPct}% – {l.maxPct}%</div>
              <p>{en ? LEVEL_EN[l.level].description : l.description}</p>
              <div className="nx-lv-goal"><span>{t.rowGoal}</span>{en ? LEVEL_EN[l.level].goal : l.goal}</div>
            </div>
          ))}
        </div>
        <div className="nx-arrow" />
      </section>

      <section className="nx-sec nx-split">
        <div className="nx-card">
          <h3>{t.howTitle}</h3>
          <ol className="nx-how">{t.how.map((s, i) => <li key={i}><em>{i + 1}</em>{s}</li>)}</ol>
        </div>
        <div className="nx-card">
          <h3>{t.prev}</h3>
          {list.length === 0 ? <p className="nx-muted">{t.none}</p> : (
            <ul className="nx-prev">
              {list.slice(0, 6).map((a) => (
                <li key={a.id}><Link href={`/naii-assessment/${a.id}`}><b>{a.entity}</b><span>{a.answered}/{totalQ} · {a.updatedAt.slice(0, 10)}</span></Link></li>
              ))}
            </ul>
          )}
        </div>
      </section>
      <div className="nx-src">{t.source}</div>
    </div>
  );
}
