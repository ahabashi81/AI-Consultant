import { competitorMap, competitorMapGroups } from "@/lib/ai-market-study2";

const W = 640, H = 470, CX = W / 2, CY = H / 2;
// Ring per group: closest competitors (AI & NAII specialists) nearest to Nabeh.
const RING: Record<string, { r: number; start: number }> = {
  naii: { r: 92, start: -90 },
  saudi: { r: 158, start: 0 },
  global: { r: 218, start: 45 },
};

export function CompetitorMap() {
  const col = Object.fromEntries(competitorMapGroups.map((g) => [g.id, g.c]));
  const order = ["global", "saudi", "naii"];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="cm-svg" role="img" aria-label="Competitors around Nabeh">
      <defs>
        <radialGradient id="cmGlow"><stop offset="0%" stopColor="#FFD66B" stopOpacity=".6" /><stop offset="100%" stopColor="#FFD66B" stopOpacity="0" /></radialGradient>
      </defs>
      {order.map((g) => (
        <circle key={g} cx={CX} cy={CY} r={RING[g].r} fill={g === "naii" ? "#FFF6EE" : g === "saudi" ? "#F1FAFA" : "#F6F4FD"} stroke={col[g]} strokeOpacity=".35" strokeWidth="1.5" />
      ))}
      {order.map((g) => {
        const items = competitorMap.filter((c) => c.g === g);
        const { r, start } = RING[g];
        return items.map((c, i) => {
          const a = ((start + (360 / items.length) * i) * Math.PI) / 180;
          const x = CX + r * Math.cos(a), y = CY + r * Math.sin(a);
          const w = c.n.length * 7 + 34;
          return (
            <g key={c.n}>
              <rect x={x - w / 2} y={y - 13} width={w} height={26} rx={13} fill="#fff" stroke={col[g]} strokeWidth="1.6" />
              <circle cx={x - w / 2 + 13} cy={y} r="4" fill={col[g]} />
              <text x={x + 7} y={y + 4} textAnchor="middle" className="cm-n">{c.n}</text>
            </g>
          );
        });
      })}
      <circle cx={CX} cy={CY} r="52" fill="url(#cmGlow)" />
      <circle cx={CX} cy={CY} r="34" fill="#382E68" stroke="#F2B705" strokeWidth="4" />
      <text x={CX} y={CY + 5} textAnchor="middle" className="cm-us">Nabeh</text>
    </svg>
  );
}
