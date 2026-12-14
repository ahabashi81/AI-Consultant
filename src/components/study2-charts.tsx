"use client";

import { Bar, BarChart, CartesianGrid, Cell, ComposedChart, LabelList, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { sarFromUsdM, usdText, sarText } from "@/lib/ai-market-study2";

const RATE = 3.75;
const GRID = "#E7E4F2";
const AXIS = { fontSize: 12, fill: "#5E5878" };

function Tip({ title, lines }: { title: string; lines: string[] }) {
  return (
    <div className="cco-tip">
      <b>{title}</b>
      {lines.map((l) => <span key={l}>{l}</span>)}
    </div>
  );
}

type YearPoint = { year: number; usdM: number; published: boolean };

/** Bar-top label: SAR large, USD small beneath. */
function sarUsdLabel(fill: string, size = 14) {
  const SarUsdLabel = (props: unknown) => {
    const { x, y, width, value } = props as { x: number; y: number; width: number; value: number | null };
    if (value == null) return null;
    const cx = Number(x) + Number(width) / 2;
    return (
      <text x={cx} y={Number(y) - 22} textAnchor="middle">
        <tspan x={cx} fontSize={size} fontWeight={800} fill={fill}>{sarText(Number(value))}</tspan>
        <tspan x={cx} dy={15} fontSize={11} fill="#6B6785">{usdText(Number(value))}</tspan>
      </text>
    );
  };
  return SarUsdLabel;
}

/** Market size per year (USD millions on the axis, as published), labels on the first and last published years. */
export function YearBars({ data, color, height = 340, compact = false }: { data: YearPoint[]; color: string; height?: number; compact?: boolean }) {
  const rows = data.map((d) => ({ ...d, label: d.published && (d.year === data[0].year || d.year === data[data.length - 1].year) ? d.usdM : null }));
  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer>
        <BarChart data={rows} margin={{ top: 44, right: 24, left: compact ? 30 : 0, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke={GRID} />
          <XAxis dataKey="year" tick={{ ...AXIS, fontSize: compact ? 10 : 12 }} axisLine={false} tickLine={false} interval={0} />
          <YAxis hide={compact} tick={AXIS} axisLine={false} tickLine={false} width={56} tickFormatter={(v) => Number(v).toLocaleString("en-US")} />
          <Tooltip cursor={{ fill: "rgba(91,75,196,.06)" }} content={({ active, payload, label }) => {
            if (!active || !payload?.length) return null;
            const d = payload[0].payload as (typeof rows)[number];
            return <Tip title={String(label)} lines={[sarText(d.usdM), `${usdText(d.usdM)} (as published)`, d.published ? "Published value" : "Estimate at the published growth rate"]} />;
          }} />
          <Bar dataKey="usdM" radius={[4, 4, 0, 0]} barSize={compact ? 18 : 44} isAnimationActive={false}>
            {rows.map((d) => <Cell key={d.year} fill={color} fillOpacity={d.published ? 1 : 0.75} />)}
            <LabelList dataKey="label" content={sarUsdLabel("#1F1A3A", 13)} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

/** Two-bar start vs. forecast chart (USD millions), as in the publisher's snapshot. */
export function StartEndBars({ start, end, height = 260 }: { start: YearPoint; end: YearPoint; height?: number }) {
  const rows = [
    { year: String(start.year), usdM: start.usdM, fill: "#9A9A9A" },
    { year: String(end.year), usdM: end.usdM, fill: "#F2B300" },
  ];
  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer>
        <BarChart data={rows} margin={{ top: 42, right: 10, left: 10, bottom: 0 }}>
          <XAxis dataKey="year" tick={{ fontSize: 15, fill: "#2B2547", fontWeight: 700 }} axisLine={{ stroke: "#B9B4CC" }} tickLine={false} />
          <YAxis hide domain={[0, "dataMax"]} />
          <Tooltip cursor={{ fill: "rgba(91,75,196,.06)" }} content={({ active, payload, label }) => {
            if (!active || !payload?.length) return null;
            const d = payload[0].payload as (typeof rows)[number];
            return <Tip title={String(label)} lines={[sarText(d.usdM), `${usdText(d.usdM)} (as published)`]} />;
          }} />
          <Bar dataKey="usdM" barSize={56} isAnimationActive={false}>
            {rows.map((d) => <Cell key={d.year} fill={d.fill} />)}
            <LabelList dataKey="usdM" content={sarUsdLabel("#2B2547", 15)} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

/** 2026 market size by source (SAR billions). */
export function SizeBySource({ data }: { data: { name: string; scope: string; usdM: number; color: string }[] }) {
  const rows = data.map((d) => ({ ...d, sarB: (d.usdM * RATE) / 1000 }));
  return (
    <div style={{ width: "100%", height: 260 }}>
      <ResponsiveContainer>
        <BarChart data={rows} layout="vertical" margin={{ left: 10, right: 90, top: 6, bottom: 6 }}>
          <CartesianGrid horizontal={false} stroke={GRID} />
          <XAxis type="number" tick={AXIS} tickFormatter={(v) => `${v}B`} axisLine={false} tickLine={false} />
          <YAxis type="category" dataKey="name" width={150} tick={AXIS} axisLine={false} tickLine={false} />
          <Tooltip cursor={{ fill: "rgba(91,75,196,.06)" }} content={({ active, payload }) => {
            if (!active || !payload?.length) return null;
            const d = payload[0].payload as (typeof rows)[number];
            return <Tip title={d.name} lines={[`2026: ${sarFromUsdM(d.usdM)} (${usdText(d.usdM)})`, `Scope: ${d.scope}`]} />;
          }} />
          <Bar dataKey="sarB" barSize={30} radius={[0, 6, 6, 0]} isAnimationActive={false}>
            {rows.map((d) => <Cell key={d.name} fill={d.color} />)}
            <LabelList dataKey="usdM" position="right" formatter={(v) => sarFromUsdM(Number(v))} style={{ fontSize: 12.5, fill: "#2B2547", fontWeight: 700 }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

type Series = { key: string; name: string; color: string; points: { year: number; usdM: number; published: boolean }[] };

/** Projected market size per source over time, log scale, published points marked. */
export function Trajectories({ series, from, to }: { series: Series[]; from: number; to: number }) {
  const years = Array.from({ length: to - from + 1 }, (_, i) => from + i);
  const rows = years.map((year) => {
    const row: Record<string, number | boolean | null> = { year };
    for (const s of series) {
      const p = s.points.find((x) => x.year === year);
      row[s.key] = p ? (p.usdM * RATE) / 1000 : null;
      row[`${s.key}_pub`] = p?.published ?? false;
    }
    return row;
  });
  return (
    <div style={{ width: "100%", height: 360 }}>
      <ResponsiveContainer>
        <LineChart data={rows} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke={GRID} />
          <XAxis dataKey="year" tick={AXIS} axisLine={false} tickLine={false} padding={{ left: 12, right: 12 }} />
          <YAxis scale="log" domain={[3, 100]} ticks={[5, 10, 25, 50, 100]} allowDataOverflow tick={AXIS} tickFormatter={(v) => `${v}B`} axisLine={false} tickLine={false} width={48} />
          <Tooltip content={({ active, payload, label }) => {
            if (!active || !payload?.length) return null;
            const lines = payload.filter((p) => p.value != null).map((p) => {
              const s = series.find((x) => x.key === p.dataKey)!;
              const pub = (p.payload as Record<string, boolean>)[`${s.key}_pub`];
              const usdM = (Number(p.value) * 1000) / RATE;
              return `${s.name}: ${sarFromUsdM(usdM)} (${usdText(usdM)})${pub ? " · published" : " · estimate"}`;
            });
            return <Tip title={String(label)} lines={lines} />;
          }} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          {series.map((s) => (
            <Line key={s.key} type="monotone" dataKey={s.key} name={s.name} stroke={s.color} strokeWidth={2.5} connectNulls isAnimationActive={false}
              dot={(props) => {
                const { cx, cy, payload, key } = props as { cx: number; cy: number; payload: Record<string, unknown>; key: string };
                if (cx == null || cy == null || payload[s.key] == null) return <g key={key} />;
                return payload[`${s.key}_pub`]
                  ? <circle key={key} cx={cx} cy={cy} r={5.5} fill={s.color} stroke="#fff" strokeWidth={2} />
                  : <circle key={key} cx={cx} cy={cy} r={2.5} fill="#fff" stroke={s.color} strokeWidth={1.5} />;
              }} />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

/** Stated vs. implied CAGR per source. */
export function GrowthCompare({ data }: { data: { name: string; stated: number; implied: number; color: string }[] }) {
  return (
    <div style={{ width: "100%", height: 260 }}>
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 22, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke={GRID} />
          <XAxis dataKey="name" tick={AXIS} axisLine={false} tickLine={false} interval={0} />
          <YAxis tick={AXIS} tickFormatter={(v) => `${v}%`} axisLine={false} tickLine={false} width={40} />
          <Tooltip cursor={{ fill: "rgba(91,75,196,.06)" }} content={({ active, payload, label }) => {
            if (!active || !payload?.length) return null;
            const d = payload[0].payload as (typeof data)[number];
            return <Tip title={String(label)} lines={[`Stated CAGR: ${d.stated.toFixed(1)}%`, `Implied by published values: ${d.implied.toFixed(1)}%`]} />;
          }} />
          <Bar dataKey="stated" barSize={42} radius={[6, 6, 0, 0]} isAnimationActive={false}>
            {data.map((d) => <Cell key={d.name} fill={d.color} />)}
            <LabelList dataKey="stated" position="top" formatter={(v) => `${Number(v).toFixed(1)}%`} style={{ fontSize: 12.5, fill: "#2B2547", fontWeight: 700 }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

type OSeries = { key: string; name: string; color: string; points: { year: number; usdM: number; published: boolean }[]; labelBelow?: boolean };

const usdShort = (usdM: number) => (usdM >= 1000 ? `$${(usdM / 1000).toFixed(2)}B` : `$${usdM.toFixed(2)}M`);
const axisSar = (sarM: number) => (sarM >= 1000 ? `SAR ${sarM / 1000}B` : `SAR ${sarM}M`);

/** Market size over time by market (USD, log scale), published points marked and labelled. */
export function GrowthOutlook({ series, from, to, height = 400 }: { series: OSeries[]; from: number; to: number; height?: number }) {
  const years = Array.from({ length: to - from + 1 }, (_, i) => from + i);
  const rows = years.map((year) => {
    const row: Record<string, number | boolean | null> = { year };
    for (const s of series) {
      const p = s.points.find((x) => x.year === year);
      row[s.key] = p ? p.usdM * RATE : null; // SAR millions
      row[`${s.key}_pub`] = p?.published ?? false;
    }
    return row;
  });
  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer>
        <LineChart data={rows} margin={{ top: 40, right: 24, left: 4, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke={GRID} />
          <XAxis dataKey="year" tick={AXIS} axisLine={false} tickLine={false} padding={{ left: 12, right: 12 }} />
          <YAxis scale="log" domain={[50, 150000]} ticks={[100, 1000, 10000, 100000]} allowDataOverflow tick={AXIS} tickFormatter={(v) => axisSar(Number(v))} axisLine={false} tickLine={false} width={88} />
          <Tooltip content={({ active, payload, label }) => {
            if (!active || !payload?.length) return null;
            const lines = payload.filter((p) => p.value != null).map((p) => {
              const s = series.find((x) => x.key === p.dataKey)!;
              const pub = (p.payload as Record<string, boolean>)[`${s.key}_pub`];
              return `${s.name}: ${sarText(Number(p.value) / RATE)} (${usdShort(Number(p.value) / RATE)})${pub ? " · published" : " · estimate"}`;
            });
            return <Tip title={String(label)} lines={lines} />;
          }} />
          {series.map((s) => (
            <Line key={s.key} type="monotone" dataKey={s.key} name={s.name} stroke={s.color} strokeWidth={3} connectNulls isAnimationActive={false}
              dot={(props) => {
                const { cx, cy, payload, key } = props as { cx: number; cy: number; payload: Record<string, unknown>; key: string };
                if (cx == null || cy == null || payload[s.key] == null) return <g key={key} />;
                const year = Number(payload.year);
                const pub = Boolean(payload[`${s.key}_pub`]);
                const edge = year === from || year === to;
                if (!edge) return pub
                  ? <circle key={key} cx={cx} cy={cy} r={5} fill={s.color} stroke="#fff" strokeWidth={2} />
                  : <circle key={key} cx={cx} cy={cy} r={2.5} fill="#fff" stroke={s.color} strokeWidth={1.5} />;
                // Values are labelled at the first and last year of the range.
                const anchor = year === from ? "start" : "end";
                const lx = anchor === "start" ? cx - 4 : anchor === "end" ? cx + 4 : cx;
                const below = s.labelBelow;
                return (
                  <g key={key}>
                    <circle cx={cx} cy={cy} r={pub ? 6 : 4} fill={pub ? s.color : "#fff"} stroke={pub ? "#fff" : s.color} strokeWidth={2} />
                    <text x={lx} y={below ? cy + 22 : cy - 24} textAnchor={anchor}>
                      <tspan x={lx} fontSize={12.5} fontWeight={800} fill={s.color}>{sarText(Number(payload[s.key]) / RATE)}</tspan>
                      <tspan x={lx} dy={13} fontSize={10.5} fill="#6B6785">{usdShort(Number(payload[s.key]) / RATE)}</tspan>
                    </text>
                  </g>
                );
              }} />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

const SECTOR_COLORS = ["#5B4BC4", "#E07B39", "#3A93D9", "#B5468F", "#2E9E6F"];

/** Section 2: target entities by sector (donut + legend with count, share and source). */
export function SectorDonut({ data }: { data: { name: string; detail: string; count: number; source: string }[] }) {
  const total = data.reduce((a, d) => a + d.count, 0);
  const rows = data.map((d, i) => ({ ...d, pct: (d.count / total) * 100, color: SECTOR_COLORS[i % SECTOR_COLORS.length] }));
  return (
    <div className="sz-donut">
      <div className="sz-donut-chart">
        <ResponsiveContainer>
          <PieChart>
            <Pie data={rows} dataKey="count" nameKey="name" innerRadius="62%" outerRadius="96%" paddingAngle={2} stroke="#fff" strokeWidth={2} startAngle={90} endAngle={-270} isAnimationActive={false}>
              {rows.map((d) => <Cell key={d.name} fill={d.color} />)}
            </Pie>
            <Tooltip content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const d = payload[0].payload as (typeof rows)[number];
              return <Tip title={d.name} lines={[d.detail, `${d.count} entities (${d.pct.toFixed(1)}%)`, `Source: ${d.source}`]} />;
            }} />
          </PieChart>
        </ResponsiveContainer>
        <div className="sz-donut-center"><b>{total}</b><span>target entities</span></div>
      </div>
      <ul className="sz-legend">
        {rows.map((d) => (
          <li key={d.name} style={{ "--c": d.color } as React.CSSProperties}>
            <i />
            <div><b>{d.name}</b><span>{d.detail} · {d.source}</span></div>
            <strong>{d.count}</strong>
            <em>{d.pct.toFixed(0)}%</em>
            <div className="sz-legend-bar"><div style={{ width: `${d.pct}%` }} /></div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const TEAM_COLORS = { core: "#5B4BC4", ondemand: "#E07B39" } as const;
const kSar = (v: number) => `SAR ${(v / 1000).toLocaleString("en-US")}K`;
const kUsd = (v: number) => `$${(v / 3.75 / 1000).toLocaleString("en-US", { maximumFractionDigits: 1 })}K`;

/** Section 4: monthly cost per role, core vs on-demand. */
export function TeamCostBars({ data }: { data: { role: string; allocation: string; monthlySar: number; kind: "core" | "ondemand" }[] }) {
  const rows = data.map((d) => ({ ...d, label: `${d.role} (${d.allocation})` }));
  return (
    <div style={{ width: "100%", height: rows.length * 52 + 30 }}>
      <ResponsiveContainer>
        <BarChart data={rows} layout="vertical" margin={{ top: 4, right: 110, left: 10, bottom: 4 }}>
          <CartesianGrid horizontal={false} stroke={GRID} />
          <XAxis type="number" tick={AXIS} axisLine={false} tickLine={false} tickFormatter={(v) => `${Number(v) / 1000}K`} domain={[0, 45000]} ticks={[0, 10000, 20000, 30000, 40000]} />
          <YAxis type="category" dataKey="label" width={290} tick={{ fontSize: 12.5, fill: "#2B2547" }} axisLine={false} tickLine={false} />
          <Tooltip cursor={{ fill: "rgba(91,75,196,.06)" }} content={({ active, payload }) => {
            if (!active || !payload?.length) return null;
            const d = payload[0].payload as (typeof rows)[number];
            return <Tip title={d.role} lines={[`${kSar(d.monthlySar)} per month`, `${kUsd(d.monthlySar)} per month`, d.kind === "core" ? "Core team" : "On-demand, when engaged"]} />;
          }} />
          <Bar dataKey="monthlySar" barSize={22} radius={[0, 4, 4, 0]} isAnimationActive={false}>
            {rows.map((d) => <Cell key={d.role} fill={TEAM_COLORS[d.kind]} />)}
            <LabelList dataKey="monthlySar" content={(props: unknown) => {
              const { x, y, width, height, value } = props as { x: number; y: number; width: number; height: number; value: number };
              const lx = Number(x) + Number(width) + 8; const cy = Number(y) + Number(height) / 2;
              return (
                <text x={lx} y={cy - 2} textAnchor="start">
                  <tspan x={lx} fontSize={13} fontWeight={800} fill="#1F1A3A">{kSar(Number(value))}</tspan>
                  <tspan x={lx} dy={13} fontSize={10.5} fill="#6B6785">{kUsd(Number(value))}</tspan>
                </text>
              );
            }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

/** Section 4: waterfall of annual cost, role by role, ending in the total. */
export function CostWaterfall({ steps }: { steps: { label: string; value: number; kind: "core" | "ondemand" }[] }) {
  let run = 0;
  const rows = steps.map((s) => { const r: { label: string; value: number; kind: string; base: number; fill: string } = { ...s, base: run, fill: TEAM_COLORS[s.kind] }; run += s.value; return r; });
  const total = run;
  rows.push({ label: "Total per year", value: total, kind: "core", base: 0, fill: "#2B2547" });
  const max = Math.ceil(total / 200000) * 200000;
  return (
    <div style={{ width: "100%", height: 400 }}>
      <ResponsiveContainer>
        <BarChart data={rows} margin={{ top: 40, right: 10, left: 6, bottom: 10 }}>
          <CartesianGrid vertical={false} stroke={GRID} />
          <XAxis dataKey="label" interval={0} tick={({ x, y, payload }) => {
            const words = String(payload.value).split(" ");
            const lines: string[] = []; let cur = "";
            for (const w of words) { if ((cur + " " + w).trim().length > 16) { lines.push(cur.trim()); cur = w; } else cur += " " + w; }
            lines.push(cur.trim());
            return <text x={x} y={Number(y) + 12} textAnchor="middle" fontSize={11.5} fill="#2B2547">{lines.map((l, i) => <tspan key={i} x={x} dy={i === 0 ? 0 : 13}>{l}</tspan>)}</text>;
          }} height={54} axisLine={false} tickLine={false} />
          <YAxis tick={AXIS} axisLine={false} tickLine={false} width={84} domain={[0, max]} tickFormatter={(v) => (Number(v) >= 1000000 ? `SAR ${Number(v) / 1000000}M` : `SAR ${Number(v) / 1000}K`)} />
          <Tooltip cursor={{ fill: "rgba(91,75,196,.06)" }} content={({ active, payload }) => {
            if (!active || !payload?.length) return null;
            const d = payload[payload.length - 1].payload as (typeof rows)[number];
            return <Tip title={d.label} lines={[`${kSar(d.value)} per year`, `${kUsd(d.value)} per year`]} />;
          }} />
          <Bar dataKey="base" stackId="w" isAnimationActive={false}>{rows.map((d) => <Cell key={d.label} fill="#fff" fillOpacity={0} />)}</Bar>
          <Bar dataKey="value" stackId="w" barSize={46} radius={[4, 4, 0, 0]} isAnimationActive={false}>
            {rows.map((d) => <Cell key={d.label} fill={d.fill} />)}
            <LabelList dataKey="value" content={sarUsdLabelK()} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function sarUsdLabelK() {
  const L = (props: unknown) => {
    const { x, y, width, value } = props as { x: number; y: number; width: number; value: number };
    const cx = Number(x) + Number(width) / 2;
    return (
      <text x={cx} y={Number(y) - 22} textAnchor="middle">
        <tspan x={cx} fontSize={13} fontWeight={800} fill="#1F1A3A">{kSar(Number(value))}</tspan>
        <tspan x={cx} dy={14} fontSize={10.5} fill="#6B6785">{kUsd(Number(value))}</tspan>
      </text>
    );
  };
  return L;
}

/** Section 4: where the annual cost goes (donut, total in the centre, legend with SAR/USD and share). */
export function CostDonut({ data }: { data: { role: string; value: number; kind: "core" | "ondemand" }[] }) {
  const total = data.reduce((a, d) => a + d.value, 0);
  const core = ["#3F3194", "#6E5FD3", "#9C90E6"];
  const od = ["#C25E1F", "#E07B39", "#F0A570"];
  let ci = 0, oi = 0;
  const rows = data.map((d) => ({ ...d, pct: (d.value / total) * 100, color: d.kind === "core" ? core[ci++ % 3] : od[oi++ % 3] }));
  const groups = [
    { name: "Core team", kind: "core" as const },
    { name: "On-demand experts (25% use)", kind: "ondemand" as const },
  ];
  return (
    <div className="cd-wrap">
      <div className="cd-chart">
        <ResponsiveContainer>
          <PieChart>
            <Pie data={rows} dataKey="value" nameKey="role" innerRadius="60%" outerRadius="95%" paddingAngle={1.5} stroke="#fff" strokeWidth={2} startAngle={90} endAngle={-270} isAnimationActive={false}>
              {rows.map((d) => <Cell key={d.role} fill={d.color} />)}
            </Pie>
            <Tooltip content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const d = payload[0].payload as (typeof rows)[number];
              return <Tip title={d.role} lines={[`${kSar(d.value)} per year (${d.pct.toFixed(0)}%)`, `${kUsd(d.value)} per year`]} />;
            }} />
          </PieChart>
        </ResponsiveContainer>
        <div className="cd-center"><span>Total per year</span><b>{kSar(total)}</b><small>{kUsd(total)}</small></div>
      </div>
      <div className="cd-legend">
        {groups.map((g) => {
          const items = rows.filter((r) => r.kind === g.kind);
          const sum = items.reduce((a, r) => a + r.value, 0);
          return (
            <div key={g.kind} className="cd-group">
              <div className="cd-group-head"><b>{g.name}</b><span>{kSar(sum)} · {((sum / total) * 100).toFixed(0)}%</span></div>
              {items.map((r) => (
                <div key={r.role} className="cd-item">
                  <i style={{ background: r.color }} />
                  <span className="cd-role">{r.role}</span>
                  <span className="cd-val"><b>{kSar(r.value)}</b><small>{kUsd(r.value)}</small></span>
                  <em>{r.pct.toFixed(0)}%</em>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Year-by-year market size (SAR) as bars in the market's colour, with a dashed trend line. */
export function TrendBars({ data, color, line = "#E07B39", height = 260, compact = false }: { data: YearPoint[]; color: string; line?: string; height?: number; compact?: boolean }) {
  const big = data[data.length - 1].usdM * RATE >= 1000;
  const unit = big ? "B" : "M";
  const rows = data.map((d) => ({ ...d, v: big ? (d.usdM * RATE) / 1000 : d.usdM * RATE }));
  const many = rows.length > 7 || compact;
  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer>
        <ComposedChart data={rows} margin={{ top: 22, right: 6, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke={GRID} />
          <XAxis dataKey="year" tick={{ ...AXIS, fontSize: many ? 10.5 : 12 }} axisLine={false} tickLine={false} interval={0} />
          <YAxis tick={{ ...AXIS, fontSize: 11 }} axisLine={false} tickLine={false} width={compact && big ? 34 : 42} tickFormatter={(v) => `${v}${unit}`} />
          <Tooltip cursor={{ fill: "rgba(91,75,196,.06)" }} content={({ active, payload, label }) => {
            if (!active || !payload?.length) return null;
            const d = payload[0].payload as (typeof rows)[number];
            return <Tip title={String(label)} lines={[sarText(d.usdM), `${usdText(d.usdM)} (USD)`, d.published ? "Published value" : "Estimate between published values"]} />;
          }} />
          <Bar dataKey="v" fill={color} fillOpacity={0.45} radius={[5, 5, 0, 0]} barSize={compact ? 22 : many ? 20 : 34} isAnimationActive={false}>
            <LabelList dataKey="v" position="top" offset={8} formatter={(v) => `${Number(v).toFixed(big && !many ? 2 : 1)}${unit}`} style={{ fontSize: compact ? 10 : many ? 9.5 : 11, fill: "#2B2547", fontWeight: 700 }} />
          </Bar>
          <Line dataKey="v" stroke={line} strokeWidth={2.6} strokeDasharray="6 4" dot={{ r: 3.5, fill: line, stroke: "#fff", strokeWidth: 1 }} isAnimationActive={false} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

/** Suggested AI consulting market per year (SAR billions, rounded labels). */
export function SuggestedBars({ data, color = "#5B4BC4", height = 300 }: { data: { year: number; usdM: number; marketUsdM: number }[]; color?: string; height?: number }) {
  const rows = data.map((d) => ({ year: d.year, v: (d.usdM * RATE) / 1000, m: (d.marketUsdM * RATE) / 1000 }));
  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer>
        <BarChart data={rows} margin={{ top: 28, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke={GRID} />
          <XAxis dataKey="year" tick={AXIS} axisLine={false} tickLine={false} />
          <YAxis tick={AXIS} axisLine={false} tickLine={false} width={44} tickFormatter={(v) => `${v}B`} />
          <Tooltip cursor={{ fill: "rgba(91,75,196,.06)" }} content={({ active, payload, label }) => {
            if (!active || !payload?.length) return null;
            const r = payload[0].payload as (typeof rows)[number];
            return <Tip title={String(label)} lines={[`AI consulting: ≈ SAR ${r.v.toFixed(2)}B`, `Software consulting market: SAR ${r.m.toFixed(1)}B`]} />;
          }} />
          <Bar dataKey="v" fill={color} radius={[6, 6, 0, 0]} barSize={52} isAnimationActive={false}>
            <LabelList dataKey="v" position="top" offset={8} formatter={(v) => `≈ ${Number(v).toFixed(1)}B`} style={{ fontSize: 13.5, fill: "#2B2547", fontWeight: 800 }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
