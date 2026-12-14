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
      {/* quadrants */}
      <rect x={P} y={P} width={(W - 2 * P) / 2} height={(H - 2 * P) / 2} fill="#F4F2FB" rx="14" />
      <rect x={W / 2} y={P} width={(W - 2 * P) / 2} height={(H - 2 * P) / 2} fill="#EEEBFD" rx="14" />
      <rect x={P} y={H / 2} width={(W - 2 * P) / 2} height={(H - 2 * P) / 2} fill="#F8F7FC" rx="14" />
      <rect x={W / 2} y={H / 2} width={(W - 2 * P) / 2} height={(H - 2 * P) / 2} fill="#FFF6EE" rx="14" />
      <text x={P + 12} y={P + 20} className="cm-q">Scale IT & transformation</text>
      <text x={W - P - 12} y={P + 20} className="cm-q" textAnchor="end">Premium strategy & AI</text>
      <text x={P + 12} y={H - P - 12} className="cm-q">Local IT services</text>
      <text x={W - P - 12} y={H - P - 12} className="cm-q" textAnchor="end">Niche AI specialists</text>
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
