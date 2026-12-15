import Link from "next/link";
import { mLevels, structure } from "@/lib/maturity/structure";

export const dynamic = "force-dynamic";

const PC = ["#382E68", "#6A55E8", "#3E8EDE"];
const axes = structure.flatMap((p, pi) => p.axes.map((a) => ({ ...a, pi })));
const nDom = axes.reduce((s, a) => s + a.domains.length, 0);
const nQ = axes.reduce((s, a) => s + a.domains.reduce((x, d) => x + d.q, 0), 0);

function Wheel({ en }: { en: boolean }) {
  const cx = 180, cy = 180, r1 = 72, r2 = 150, r3 = 172, n = axes.length, gap = 0.012;
  const pt = (r: number, a: number) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  const arc = (ra: number, rb: number, a0: number, a1: number) => {
    const [x0, y0] = pt(rb, a0), [x1, y1] = pt(rb, a1), [x2, y2] = pt(ra, a1), [x3, y3] = pt(ra, a0);
    const lg = a1 - a0 > Math.PI ? 1 : 0;
    return `M${x0},${y0} A${rb},${rb} 0 ${lg} 1 ${x1},${y1} L${x2},${y2} A${ra},${ra} 0 ${lg} 0 ${x3},${y3}Z`;
  };
  const step = (2 * Math.PI) / n;
  let k = 0;
  return (
    <svg viewBox="0 0 360 360" width="100%">
      {structure.map((p, pi) => {
        const a0 = k * step, a1 = (k + p.axes.length) * step; k += p.axes.length;
        return <path key={p.ar} d={arc(r2 + 4, r3, a0 + gap, a1 - gap)} fill={PC[pi]} opacity={0.9} />;
      })}
      {axes.map((a, i) => {
        const a0 = i * step + gap, a1 = (i + 1) * step - gap, mid = (a0 + a1) / 2;
        const [tx, ty] = pt((r1 + r2) / 2 + 4, mid);
        return (
          <g key={a.ar}>
            <path d={arc(r1, r2, a0, a1)} fill={PC[a.pi]} opacity={0.14 + (i % 3) * 0.05} />
            <text x={tx} y={ty - 6} textAnchor="middle" fontSize="15" fontWeight="900" fill={PC[a.pi]}>{i + 1}</text>
            <text x={tx} y={ty + 10} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#2B2350">{(en ? a.en : a.ar).replace("الذكاء الاصطناعي التوليدي", "التوليدي").replace("Generative AI", "GenAI").split(/ و| & /)[0]}</text>
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={r1 - 6} fill="url(#g)" />
      <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stopColor="#6A85FF" /><stop offset="1" stopColor="#8A72FB" /></linearGradient></defs>
      <text x={cx} y={cy - 4} textAnchor="middle" fill="#fff" fontSize="15" fontWeight="900">{en ? "AI" : "نضج"}</text>
      <text x={cx} y={cy + 16} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">{en ? "Maturity" : "الذكاء الاصطناعي"}</text>
    </svg>
  );
}

export default async function MaturityIntro({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const en = (await searchParams).lang === "en";
  const sectors = en
    ? [["Government", 1], ["Semi-government", 1], ["Banking & finance", 0], ["Telecom & tech", 0], ["Healthcare", 0], ["Energy & industry", 0], ["Retail & services", 0]]
    : [["حكومي", 1], ["شبه حكومي", 1], ["بنوك ومالية", 0], ["اتصالات وتقنية", 0], ["صحة", 0], ["طاقة وصناعة", 0], ["تجزئة وخدمات", 0]];
  const outs = en
    ? [["🎯", "Maturity score", "One score from 0 to 100 and a level from 0 to 5."], ["🧭", "Gap map", "Strengths and gaps for each of the 9 axes."], ["📄", "Executive report", "A one-page summary for leadership."], ["🗺️", "12-month roadmap", "Priority actions to reach the next level."]]
    : [["🎯", "درجة النضج", "درجة واحدة من 100 ومستوى من 0 إلى 5."], ["🧭", "خريطة الفجوات", "نقاط القوة والفجوات في كل محور من المحاور التسعة."], ["📄", "التقرير التنفيذي", "ملخص من صفحة واحدة للإدارة العليا."], ["🗺️", "خارطة طريق 12 شهرًا", "أولويات العمل للوصول إلى المستوى التالي."]];
  return (
    <div dir={en ? "ltr" : "rtl"} className="mx">
      <header className="mx-hero">
        <div>
          <span className="mx-eyebrow">{en ? "Nabeh · AI Consulting Unit" : "نبيه · وحدة استشارات الذكاء الاصطناعي"}</span>
          <h1>{en ? "Nabeh AI Maturity Index" : "مؤشر نبيه لنضج الذكاء الاصطناعي"}</h1>
          <p>{en
            ? "Measures how ready an organization is to create value from AI, and what it should do next. Built for companies, organizations and government entities alike."
            : "يقيس مدى جاهزية الجهة لتحقيق قيمة من الذكاء الاصطناعي، وما الخطوة التالية لها. مصمّم للشركات والمنظمات والجهات الحكومية على حدّ سواء."}</p>
          <div className="mx-for">{sectors.map(([s, g]) => <span key={s as string} className={g ? "g" : ""}>{s}</span>)}</div>
          <div className="mx-row">
            <span className="mx-btn">{en ? "Start an assessment →" : "ابدأ التقييم ←"}</span>
            <Link className="mx-lang" href={en ? "/ai-maturity" : "/ai-maturity?lang=en"}>{en ? "عربي" : "English"}</Link>
          </div>
          <div className="mx-kpis">
            {[[structure.length, en ? "dimensions" : "أبعاد"], [axes.length, en ? "axes" : "محاور"], [nDom, en ? "domains" : "مجالًا"], [nQ, en ? "questions" : "سؤالًا"], [mLevels.length, en ? "levels" : "مستويات"]].map(([v, l]) => <div key={l as string}><b>{v}</b><span>{l}</span></div>)}
          </div>
        </div>
        <Wheel en={en} />
      </header>

      <section className="mx-sec">
        <h2 className="mx-h2">{en ? "What we measure" : "ماذا نقيس"}</h2>
        <p className="mx-sub">{en ? "3 dimensions, 9 axes. Items marked in gold are what most indices miss." : "3 أبعاد و9 محاور. ما يظهر باللون الذهبي لا تغطيه أغلب المؤشرات."}</p>
        <div className="mx-cols">
          {structure.map((p, pi) => (
            <div key={p.ar} className="mx-col">
              <div className="mx-col-h" style={{ background: PC[pi] }}>{en ? p.en : p.ar}<small>{p.axes.length} {en ? "axes" : "محاور"}</small></div>
              {p.axes.map((a) => {
                const i = axes.findIndex((x) => x.ar === a.ar);
                return (
                  <div key={a.ar} className="mx-ax">
                    <div className="mx-ax-h"><i style={{ background: PC[pi] }}>{i + 1}</i>{en ? a.en : a.ar}{a.domains.every((d) => d.status === "new") && <span className="nw">{en ? "New" : "جديد"}</span>}</div>
                    <div className="mx-dm">{a.domains.map((d) => <span key={d.code} className={d.status === "new" ? "nw" : ""}>{en ? d.en : d.ar}</span>)}</div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-sec">
        <h2 className="mx-h2">{en ? "The maturity journey" : "رحلة النضج"}</h2>
        <p className="mx-sub">{en ? "Six levels, from no AI to AI as a competitive edge." : "ستة مستويات، من غياب الذكاء الاصطناعي إلى جعله ميزة تنافسية."}</p>
        <div className="mx-journey">
          <div className="mx-track">
            {mLevels.map((l) => (
              <div key={l.level} className="mx-step" style={{ "--lc": l.color } as React.CSSProperties}>
                <div className="mx-dot">{l.level}</div>
                <b>{en ? l.en : l.ar}</b>
                <em>{l.min}–{l.max}</em>
                <p>{en ? l.dEn : l.dAr}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-sec">
        <h2 className="mx-h2">{en ? "What the entity receives" : "ماذا تحصل الجهة"}</h2>
        <div className="mx-outs">{outs.map(([ic, t, d]) => <div key={t} className="mx-out"><div className="ic">{ic}</div><b>{t}</b><p>{d}</p></div>)}</div>
      </section>
    </div>
  );
}
