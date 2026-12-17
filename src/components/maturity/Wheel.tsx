import { CAPS, type Lang } from "@/lib/maturity/model";

export default function Wheel({ lang, center }: { lang: Lang; center: string[] }) {
  const cx = 200, cy = 200, r0 = 70, r1 = 150, r2 = 190, n = CAPS.length;
  const p = (r: number, a: number) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  const seg = (ra: number, rb: number, a0: number, a1: number) => {
    const [x0, y0] = p(rb, a0), [x1, y1] = p(rb, a1), [x2, y2] = p(ra, a1), [x3, y3] = p(ra, a0);
    return `M${x0},${y0} A${rb},${rb} 0 0 1 ${x1},${y1} L${x2},${y2} A${ra},${ra} 0 0 0 ${x3},${y3}Z`;
  };
  // In Arabic the wheel runs counter-clockwise so capability 1 starts at the top and reads right to left.
  const dir = lang === "ar" ? -1 : 1;
  return (
    <svg viewBox="-30 -10 460 420" width="100%" style={{ maxWidth: 390 }}>
      {CAPS.map((c, i) => {
        const a0 = dir * (i * 2 * Math.PI / n), a1 = dir * ((i + 1) * 2 * Math.PI / n);
        const [s, e] = dir > 0 ? [a0 + 0.01, a1 - 0.01] : [a1 + 0.01, a0 - 0.01];
        return <g key={c.id}><path d={seg(r0, r1, s, e)} fill={c.color} opacity={0.2} /><path d={seg(r1 + 3, r2, s, e)} fill={c.color} /></g>;
      })}
      {CAPS.map((c, i) => {
        const m = dir * ((i + 0.5) * 2 * Math.PI / n);
        const [tx, ty] = p((r0 + r1) / 2, m), [lx, ly] = p((r1 + r2) / 2 + 2, m);
        let dg = (((m * 180) / Math.PI) % 360 + 360) % 360; if (dg > 90 && dg < 270) dg += 180;
        return (
          <g key={c.id}>
            <circle cx={tx} cy={ty - 6} r={17} fill={c.color} />
            <text x={tx} y={ty - 1} textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">{c.id}</text>
            <text x={tx} y={ty + 26} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#2B2350">{c.short[lang]}</text>
            <text transform={`rotate(${dg.toFixed(1)} ${lx.toFixed(1)} ${ly.toFixed(1)})`} x={lx} y={ly + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">{lang === "en" ? c.short.en.toUpperCase() : c.short.ar}</text>
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={64} fill="#fff" />
      <text x={cx} y={196} textAnchor="middle" fontSize="17" fontWeight="900" fill="#382E68">{center[0]}</text>
      <text x={cx} y={218} textAnchor="middle" fontSize="13" fontWeight="700" fill="#6A55E8">{center[1]}</text>
    </svg>
  );
}
