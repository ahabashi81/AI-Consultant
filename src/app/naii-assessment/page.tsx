import Link from "next/link";
import { compute, fmt, framework, levelOf, levels } from "@/lib/naii/scoring";
import { listAssessments, loadAnswers } from "@/lib/naii/store";
import { AXIS_EN, DOMAIN_EN, LEVEL_EN, PILLAR_EN, T, type Lang } from "@/lib/naii/i18n";

export const dynamic = "force-dynamic";

const PILLAR_C = ["#263170", "#5F70C8", "#A9B1E4"];
const totalQ = framework.flatMap((p) => p.axes.flatMap((a) => a.domains.flatMap((d) => d.questions))).length;
const nAxes = framework.reduce((s, p) => s + p.axes.length, 0);
const nDomains = framework.reduce((s, p) => s + p.axes.reduce((x, a) => x + a.domains.length, 0), 0);

export default async function NaiiIntro({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const lang: Lang = (await searchParams).lang === "en" ? "en" : "ar";
  const t = T[lang], en = lang === "en";
  const nums = [framework.length, nAxes, nDomains, totalQ, levels.length];
  const saved = listAssessments().map((a) => {
    const r = compute(loadAnswers(a.id));
    return { ...a, r, lv: levelOf(r.overall) };
  });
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

      {saved.length > 0 && (
        <section className="nx-sec">
          <h2 className="nx-h2">{t.prev}</h2>
          <div className="nx-saved">
            {saved.map((a) => (
              <div key={a.id} className="nx-sv" style={{ "--lc": a.lv?.color ?? "#C9CCE0" } as React.CSSProperties}>
                <div className="nx-sv-top">
                  <div><b>{a.entity}</b><span>{a.cycle}</span></div>
                  <div className="nx-sv-pct">{a.r.overall === null ? "—" : fmt(a.r.overall) + "%"}</div>
                </div>
                <div className="nx-sv-lv">{a.lv ? (en ? LEVEL_EN[a.lv.level].name : a.lv.name) : "—"}</div>
                <div className="nx-sv-bar"><i style={{ width: `${(a.r.answered / a.r.total) * 100}%` }} /></div>
                <div className="nx-sv-meta">{a.r.answered}/{a.r.total} {en ? "questions answered" : "سؤالًا مُجابًا"} · {a.updatedAt.slice(0, 10)}</div>
                <div className="nx-sv-links">
                  <Link href={`/naii-assessment/${a.id}/entry`}>{en ? "Edit" : "تعديل الإدخال"}</Link>
                  <Link href={`/naii-assessment/${a.id}`}>{en ? "Results" : "النتائج"}</Link>
                  <Link className="p" href={`/naii-assessment/${a.id}/executive`}>{en ? "Executive report" : "التقرير التنفيذي"}</Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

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
        <div className="nx-stairs">
          {levels.map((l) => (
            <div key={l.level} style={{ "--lc": l.color } as React.CSSProperties}>
              <span>{l.level}</span><i style={{ height: 8 + l.level * 12 }} />
            </div>
          ))}
        </div>
        <div className="nx-arrow" />
        <div className="nx-levels">
          {levels.map((l) => (
            <div key={l.level} className="nx-lv" style={{ "--lc": l.color } as React.CSSProperties}>
              <div className="nx-lv-name">{en ? LEVEL_EN[l.level].name : l.name}</div>
              <div className="nx-lv-score">{l.minPct}% – {l.maxPct}%</div>
              <p>{en ? LEVEL_EN[l.level].description : l.description}</p>
              <div className="nx-lv-goal"><span>{t.rowGoal}</span>{en ? LEVEL_EN[l.level].goal : l.goal}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="nx-src">{t.source}</div>
    </div>
  );
}
