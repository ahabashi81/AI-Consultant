import { competitorMap, competitorMapGroups } from "@/lib/ai-market-study2";

const W = 640, H = 460, P = 34;
const px = (x: number) => P + (x / 100) * (W - 2 * P);
const py = (y: number) => H - P - (y / 100) * (H - 2 * P);

export function CompetitorMap({ us = { x: 84, y: 52 } }: { us?: { x: number; y: number } }) {
  const col = Object.fromEntries(competitorMapGroups.map((g) => [g.id, g.c]));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="cm-svg" role="img" aria-label="Competitor positioning map">
      <defs>
        <radialGradient id="cmGlow"><stop offset="0%" stopColor="#FFD66B" stopOpacity=".55" /><stop offset="100%" stopColor="#FFD66B" stopOpacity="0" /></radialGradient>
      </defs>
      {/* plot area + quadrant tags */}
      <rect x={P} y={P} width={W - 2 * P} height={H - 2 * P} fill="#FAF9FE" stroke="#ECE9F6" rx="16" />
      {[
        { t: "Scale IT & transformation", x: P + 12, y: P + 12, a: "start" },
        { t: "Premium strategy & AI", x: W - P - 12, y: P + 12, a: "end" },
        { t: "Local IT services", x: P + 12, y: H - P - 34, a: "start" },
        { t: "Niche AI specialists", x: W - P - 12, y: H - P - 34, a: "end" },
      ].map((q) => {
        const w = q.t.length * 6.6 + 20;
        const x0 = q.a === "start" ? q.x : q.x - w;
        return (
          <g key={q.t}>
            <rect x={x0} y={q.y} width={w} height={22} rx={11} fill="#fff" stroke="#DCD6F5" />
            <text x={x0 + w / 2} y={q.y + 15} textAnchor="middle" className="cm-q">{q.t}</text>
          </g>
        );
      })}
      {/* axes */}
      <line x1={W / 2} y1={P - 6} x2={W / 2} y2={H - P + 6} stroke="#CFC8EE" strokeDasharray="4 4" />
      <line x1={P - 6} y1={H / 2} x2={W - P + 6} y2={H / 2} stroke="#CFC8EE" strokeDasharray="4 4" />
      <text x={W / 2} y={H - 8} textAnchor="middle" className="cm-ax">Generalist IT  →  Specialist AI advisory</text>
      <text x={12} y={H / 2} textAnchor="middle" className="cm-ax" transform={`rotate(-90 12 ${H / 2})`}>Local · lower price  →  Global · premium</text>
      {/* points */}
      {competitorMap.map((c) => {
        const right = c.x > 78;
        return (
          <g key={c.n}>
            <circle cx={px(c.x)} cy={py(c.y)} r="7" fill={col[c.g]} stroke="#fff" strokeWidth="2.5" />
            <text x={px(c.x) + (right ? -12 : 12)} y={py(c.y) + 4} textAnchor={right ? "end" : "start"} className="cm-n">{c.n}</text>
          </g>
        );
      })}
      {/* Nabeh */}
      <circle cx={px(us.x)} cy={py(us.y)} r="34" fill="url(#cmGlow)" />
      <circle cx={px(us.x)} cy={py(us.y)} r="11" fill="#F2B705" stroke="#382E68" strokeWidth="3" />
      <text x={px(us.x) - 18} y={py(us.y) + 5} textAnchor="end" className="cm-us">Nabeh</text>
    </svg>
  );
}
