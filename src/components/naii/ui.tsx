import { fmt, levelOf, levels } from "@/lib/naii/scoring";

// Copied from the NAII-Enablement site (src/components/ui.tsx); levels come from the static framework.

export function LevelChip({ pct, short }: { pct: number | null; short?: boolean }) {
  const l = levelOf(pct);
  if (!l) return <span className="n-chip n">غير مقيّم</span>;
  return <span className="n-chip" style={{ background: l.color }}>{short ? l.level : `المستوى ${l.level}`} · {l.name}</span>;
}
export function Bar({ pct }: { pct: number | null }) {
  const l = levelOf(pct);
  return <div className="n-bar"><i style={{ width: `${Math.max(pct ?? 0, 1.5)}%`, background: l?.color ?? "#ccc" }} /></div>;
}
export function PctBar({ pct }: { pct: number | null }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ flex: 1 }}><Bar pct={pct} /></div>
      <span className="num" style={{ width: 48 }}>{pct === null ? "—" : fmt(pct) + "%"}</span>
    </div>
  );
}
export function Ring({ pct, size = 170 }: { pct: number | null; size?: number }) {
  const r = size / 2 - 14, c = 2 * Math.PI * r, l = levelOf(pct), p = pct ?? 0;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#EEECF6" strokeWidth={14} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={l?.color ?? "#ccc"} strokeWidth={14} strokeLinecap="round"
        strokeDasharray={`${(c * p) / 100} ${c}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      <text x="50%" y="48%" textAnchor="middle" fontSize={32} fontWeight={700} fill="#382E68">{pct === null ? "—" : fmt(pct) + "%"}</text>
      <text x="50%" y="64%" textAnchor="middle" fontSize={13} fill="#6B6886">النتيجة الإجمالية</text>
    </svg>
  );
}
export function Radar({ items, target }: { items: { name: string; pct: number | null }[]; target: number }) {
  const W = 420, H = 360, cx = W / 2, cy = H / 2 + 6, R = 125, n = items.length;
  const pt = (i: number, v: number) => { const a = -Math.PI / 2 - (2 * Math.PI * i) / n; return [cx + Math.cos(a) * R * v / 100, cy + Math.sin(a) * R * v / 100]; };
  const poly = (f: (i: number) => number) => items.map((_, i) => pt(i, f(i)).join(",")).join(" ");
  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ maxWidth: W }}>
      {[25, 50, 75, 100].map((v) => <polygon key={v} points={poly(() => v)} fill="none" stroke="#E6E3F0" />)}
      {items.map((_, i) => { const [x, y] = pt(i, 100); return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#E6E3F0" />; })}
      <polygon points={poly(() => target)} fill="none" stroke="#4F97D3" strokeWidth={2} strokeDasharray="6 5" />
      <polygon points={poly((i) => items[i].pct ?? 0)} fill="rgba(165,86,229,.22)" stroke="#7030A0" strokeWidth={2.5} />
      {items.map((it, i) => {
        const [x, y] = pt(i, it.pct ?? 0), [lx, ly] = pt(i, 124);
        return (<g key={i}><circle cx={x} cy={y} r={4} fill="#7030A0" />
          <text x={lx} y={ly} textAnchor="middle" fontSize={13} fontWeight={600} fill="#1B1A33">{it.name}</text>
          <text x={lx} y={ly + 16} textAnchor="middle" fontSize={12} fill="#6B6886">{it.pct === null ? "—" : fmt(it.pct) + "%"}</text></g>);
      })}
    </svg>
  );
}
export function Scale({ pct }: { pct: number | null }) {
  const cur = levelOf(pct);
  const next = cur ? levels.find((l) => l.level === cur.level + 1) : null;
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${levels.length},1fr)`, gap: 6 }}>
      {levels.map((l) => {
        const on = cur?.level === l.level, tg = next?.level === l.level;
        return (
          <div key={l.level} style={{ borderRadius: 10, padding: "10px 6px", textAlign: "center", background: on ? l.color : "#fff", color: on ? "#fff" : "var(--ink)", border: `1.5px ${tg ? "dashed" : "solid"} ${on || tg ? l.color : "var(--line)"}` }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: on ? "#fff" : l.color }}>{l.level}</div>
            <div style={{ fontSize: 12, fontWeight: 600 }}>{l.name}</div>
            <div className="num" style={{ fontSize: 11, opacity: 0.8 }}>{l.minPct}% – {l.maxPct}%</div>
            {on && <div style={{ fontSize: 11, marginTop: 4, background: "rgba(255,255,255,.2)", borderRadius: 6 }}>موقع الجهة الآن</div>}
            {tg && <div style={{ fontSize: 11, marginTop: 4, color: l.color, fontWeight: 700 }}>المستهدف التالي</div>}
          </div>
        );
      })}
    </div>
  );
}
export function Header({ title, crumb, children }: { title: string; crumb?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="n-top">
      <div>{crumb && <div className="n-crumb">{crumb}</div>}<h1>{title}</h1></div>
      {children && <div className="n-btns noprint">{children}</div>}
    </div>
  );
}
