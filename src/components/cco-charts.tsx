"use client";

import {
  Bar, BarChart, CartesianGrid, Cell, ComposedChart, LabelList, Line, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";

const RATE = 3.75;
const GRID = "#E7E4F2";
const AXIS = { fontSize: 12, fill: "#5E5878" };
const PALETTE = ["#5B4BC4", "#3A93D9", "#E07B39", "#2E9E6F", "#B5468F"];

function Tip({ title, lines }: { title: string; lines: string[] }) {
  return (
    <div className="cco-tip">
      <b>{title}</b>
      {lines.map((l) => <span key={l}>{l}</span>)}
    </div>
  );
}
const usdB = (v: number) => `$${v.toFixed(2)}B`;
const sarB = (v: number) => `SAR ${(v * RATE).toFixed(2)}B`;
const usdM = (v: number) => `$${v < 10 ? v.toFixed(2) : v.toFixed(1)}M`;
const sarM = (v: number) => { const s = v * RATE; return s >= 1000 ? `SAR ${(s / 1000).toFixed(2)}B` : `SAR ${s < 10 ? s.toFixed(2) : s.toFixed(1)}M`; };

/** Chart 1: KSA AI market trajectory, bars with trend line. */
export function TrajectoryChart({ data }: { data: { year: string; usd: number }[] }) {
  return (
    <div style={{ width: "100%", height: 320 }}>
      <ResponsiveContainer>
        <ComposedChart data={data} margin={{ top: 24, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke={GRID} />
          <XAxis dataKey="year" tick={AXIS} axisLine={false} tickLine={false} />
          <YAxis tick={AXIS} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}B`} width={52} />
          <Tooltip cursor={{ fill: "rgba(91,75,196,.06)" }} content={({ active, payload, label }) => active && payload?.length ? <Tip title={String(label)} lines={[`USD: ${usdB(Number(payload[0].value))}`, `SAR: ${sarB(Number(payload[0].value))}`]} /> : null} />
          <Bar dataKey="usd" fill="#5B4BC4" radius={[6, 6, 0, 0]} barSize={46} isAnimationActive={false}>
            <LabelList dataKey="usd" position="top" formatter={(v) => usdB(Number(v))} style={{ fontSize: 12, fill: "#2B2547", fontWeight: 600 }} />
          </Bar>
          <Line dataKey="usd" stroke="#E07B39" strokeWidth={2.5} strokeDasharray="6 4" dot={{ r: 3, fill: "#E07B39" }} isAnimationActive={false} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

/** Chart 2: TAM -> SAM -> SOM funnel (midpoints). */
export function FunnelChart({ data }: { data: { name: string; usd: number }[] }) {
  const max = Math.max(...data.map((d) => d.usd));
  return (
    <div className="cco-funnel">
      {data.map((d, i) => {
        const w = Math.max(8, Math.sqrt(d.usd / max) * 100);
        return (
          <div key={d.name} className="cco-funnel-row" tabIndex={0}>
            <span className="cco-funnel-name">{d.name}</span>
            <div className="cco-funnel-track">
              <div className="cco-funnel-bar" style={{ width: `${w}%`, background: PALETTE[i] }} />
              <div className="cco-tip cco-funnel-tip"><b>{d.name} (midpoint)</b><span>USD: {usdM(d.usd)}</span><span>SAR: {sarM(d.usd)}</span></div>
            </div>
            <span className="cco-funnel-val">{usdM(d.usd)}<small>{sarM(d.usd)}</small></span>
          </div>
        );
      })}
      <p className="note">Bar widths use a square-root scale so the Year-1 SOM stays visible next to TAM. Hover a bar for USD and SAR.</p>
    </div>
  );
}

/** Chart 3: SAM target entities donut. */
export function EntitiesDonut({ data, total }: { data: { name: string; count: number; pct: number; source: string }[]; total: string }) {
  return (
    <div className="cco-donut">
      <div style={{ width: "100%", height: 280, position: "relative" }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie data={data} dataKey="count" nameKey="name" innerRadius="58%" outerRadius="92%" paddingAngle={2} isAnimationActive={false}>
              {data.map((d, i) => <Cell key={d.name} fill={PALETTE[i]} />)}
            </Pie>
            <Tooltip content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const d = payload[0].payload as (typeof data)[number];
              return <Tip title={d.name} lines={[`${d.count} entities (${d.pct}%)`, `Source: ${d.source}`]} />;
            }} />
          </PieChart>
        </ResponsiveContainer>
        <div className="cco-donut-center"><b>{total}</b><span>core accounts</span></div>
      </div>
      <ul className="cco-legend">
        {data.map((d, i) => (
          <li key={d.name}><i style={{ background: PALETTE[i] }} /><span>{d.name}</span><b>{d.count}</b><em>{d.pct}%</em></li>
        ))}
      </ul>
    </div>
  );
}

/** Chart 4: government AI readiness & compliance gap. */
export function ReadinessChart({ data }: { data: { name: string; pct: number }[] }) {
  return (
    <div style={{ width: "100%", height: 260 }}>
      <ResponsiveContainer>
        <BarChart data={data} layout="vertical" margin={{ left: 10, right: 60, top: 4, bottom: 4 }}>
          <CartesianGrid horizontal={false} stroke={GRID} />
          <XAxis type="number" domain={[0, 100]} tick={AXIS} tickFormatter={(v) => `${v}%`} axisLine={false} tickLine={false} />
          <YAxis type="category" dataKey="name" width={170} tick={AXIS} axisLine={false} tickLine={false} />
          <Tooltip cursor={{ fill: "rgba(91,75,196,.06)" }} content={({ active, payload }) => {
            if (!active || !payload?.length) return null;
            const d = payload[0].payload as { name: string; pct: number };
            return <Tip title={d.name} lines={[`${d.pct}% of government entities`, `Gap to 100%: ${100 - d.pct} points`]} />;
          }} />
          <Bar dataKey="pct" barSize={26} radius={[0, 6, 6, 0]} isAnimationActive={false} background={{ fill: "#F1EEFA", radius: 6 }}>
            {data.map((d) => <Cell key={d.name} fill={d.name === "Full Regulatory Compliance" ? "#E07B39" : "#5B4BC4"} />)}
            <LabelList dataKey="pct" position="right" formatter={(v) => `${v}%`} style={{ fontSize: 12, fill: "#2B2547", fontWeight: 600 }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
