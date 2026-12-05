"use client";

import {
  Bar, BarChart, CartesianGrid, ComposedChart, Legend, Line, LineChart, ResponsiveContainer,
  Scatter, ScatterChart, Tooltip, XAxis, YAxis, ZAxis, ReferenceLine, ReferenceDot, LabelList, Cell,
} from "recharts";
import { axisSar } from "@/lib/format";

// Validated categorical palette (see README → Charts). Fixed order, never cycled.
export const C = { purple: "#5B4BC4", orange: "#E07B39", blue: "#3A93D9", magenta: "#B5468F", green: "#2E9E6F" };
const GRID = "#E7E4F2";
const AXIS = { fontSize: 12, fill: "#5E5878" };
const tipStyle = { borderRadius: 10, border: "1px solid #E1DCF3", boxShadow: "0 6px 20px rgba(56,46,104,.12)", fontSize: 13 };
const m = (v: number) => `SAR ${(v / 1e6).toFixed(2)}m`;
const radius: [number, number, number, number] = [4, 4, 0, 0];
const radiusH: [number, number, number, number] = [0, 4, 4, 0];

function Frame({ height = 300, children }: { height?: number; children: React.ReactElement }) {
  return <div style={{ width: "100%", height }}><ResponsiveContainer>{children}</ResponsiveContainer></div>;
}

/** Horizontal bars, one series, value at the tip. */
export function HBar({ data, format = "sar", height, color = C.purple }: { data: { label: string; value: number }[]; format?: "sar" | "num"; height?: number; color?: string }) {
  const f = (v: number) => (format === "sar" ? m(v) : Math.round(v).toLocaleString("en-US"));
  return (
    <Frame height={height ?? Math.max(160, data.length * 56 + 30)}>
      <BarChart data={data} layout="vertical" margin={{ left: 20, right: 110, top: 4, bottom: 4 }}>
        <CartesianGrid horizontal={false} stroke={GRID} />
        <XAxis type="number" tick={AXIS} tickFormatter={format === "sar" ? axisSar : undefined} axisLine={false} tickLine={false} />
        <YAxis type="category" dataKey="label" width={190} tick={AXIS} axisLine={false} tickLine={false} />
        <Tooltip formatter={(v) => f(Number(v))} contentStyle={tipStyle} cursor={{ fill: "rgba(91,75,196,.06)" }} />
        <Bar isAnimationActive={false} dataKey="value" name="Value" fill={color} radius={radiusH} barSize={24}>
          <LabelList dataKey="value" position="right" formatter={(v) => f(Number(v))} style={{ fontSize: 12, fill: "#2B2547", fontWeight: 600 }} />
        </Bar>
      </BarChart>
    </Frame>
  );
}

/** Revenue and total cost per year (bars) with operating profit (line), one SAR axis. */
export function RevenueCost({ data }: { data: { year: number; revenue: number; cost: number; profit: number }[] }) {
  return (
    <Frame height={320}>
      <ComposedChart data={data} margin={{ left: 0, right: 16, top: 16, bottom: 0 }} barGap={2}>
        <CartesianGrid vertical={false} stroke={GRID} />
        <XAxis dataKey="year" tick={AXIS} axisLine={false} tickLine={false} />
        <YAxis tick={AXIS} tickFormatter={axisSar} axisLine={false} tickLine={false} width={48} />
        <Tooltip formatter={(v) => m(Number(v))} contentStyle={tipStyle} cursor={{ fill: "rgba(91,75,196,.06)" }} />
        <Legend wrapperStyle={{ fontSize: 13 }} />
        <ReferenceLine y={0} stroke="#B9B3CF" />
        <Bar isAnimationActive={false} dataKey="revenue" name="Revenue" fill={C.purple} radius={radius} barSize={24} />
        <Bar isAnimationActive={false} dataKey="cost" name="Total cost" fill={C.orange} radius={radius} barSize={24} />
        <Line isAnimationActive={false} dataKey="profit" name="Operating profit" stroke={C.green} strokeWidth={2} dot={{ r: 4, fill: C.green, stroke: "#fff", strokeWidth: 2 }} />
      </ComposedChart>
    </Frame>
  );
}

/** Stacked cost build-up per year. */
export function CostStack({ data }: { data: Record<string, number>[] }) {
  const series = [
    { key: "core", name: "Core team (study)", color: C.purple },
    { key: "hires", name: "Added consultants & support", color: C.blue },
    { key: "sub", name: "Subcontracting", color: C.magenta },
    { key: "opex", name: "Operating & corporate costs", color: C.orange },
    { key: "setup", name: "One-time setup", color: C.green },
  ];
  return (
    <Frame height={320}>
      <BarChart data={data} margin={{ left: 0, right: 16, top: 16, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke={GRID} />
        <XAxis dataKey="year" tick={AXIS} axisLine={false} tickLine={false} />
        <YAxis tick={AXIS} tickFormatter={axisSar} axisLine={false} tickLine={false} width={48} />
        <Tooltip formatter={(v) => m(Number(v))} contentStyle={tipStyle} cursor={{ fill: "rgba(91,75,196,.06)" }} />
        <Legend wrapperStyle={{ fontSize: 13 }} />
        {series.map((s) => (
          <Bar isAnimationActive={false} key={s.key} dataKey={s.key} name={s.name} stackId="c" fill={s.color} stroke="#fff" strokeWidth={2} barSize={40} />
        ))}
      </BarChart>
    </Frame>
  );
}

/** Cumulative profit and cumulative cash (after collection delays). */
export function Cumulative({ data }: { data: { year: number; profit: number; cash: number }[] }) {
  return (
    <Frame height={300}>
      <LineChart data={data} margin={{ left: 0, right: 24, top: 16, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke={GRID} />
        <XAxis dataKey="year" tick={AXIS} axisLine={false} tickLine={false} />
        <YAxis tick={AXIS} tickFormatter={axisSar} axisLine={false} tickLine={false} width={48} />
        <Tooltip formatter={(v) => m(Number(v))} contentStyle={tipStyle} />
        <Legend wrapperStyle={{ fontSize: 13 }} />
        <ReferenceLine y={0} stroke="#8C85A8" />
        <Line isAnimationActive={false} dataKey="profit" name="Cumulative operating profit" stroke={C.purple} strokeWidth={2} dot={{ r: 4, fill: C.purple, stroke: "#fff", strokeWidth: 2 }} />
        <Line isAnimationActive={false} dataKey="cash" name="Cumulative cash (after collections)" stroke={C.orange} strokeWidth={2} dot={{ r: 4, fill: C.orange, stroke: "#fff", strokeWidth: 2 }} />
      </LineChart>
    </Frame>
  );
}

/** Launch-year break-even: total cost curve (with step hiring) against revenue. */
export function BreakEven({ data, breakEven, target }: { data: { revenue: number; cost: number }[]; breakEven: number; target: number }) {
  const rows = data.map((d) => ({ ...d, rev: d.revenue }));
  return (
    <Frame height={320}>
      <LineChart data={rows} margin={{ left: 0, right: 24, top: 16, bottom: 16 }}>
        <CartesianGrid vertical={false} stroke={GRID} />
        <XAxis dataKey="revenue" type="number" domain={[0, "dataMax"]} tick={AXIS} tickFormatter={axisSar} axisLine={false} tickLine={false} label={{ value: "Annual revenue (SAR)", position: "insideBottom", offset: -4, fontSize: 12, fill: "#5E5878" }} />
        <YAxis tick={AXIS} tickFormatter={axisSar} axisLine={false} tickLine={false} width={48} />
        <Tooltip formatter={(v) => m(Number(v))} labelFormatter={(l) => `Revenue ${m(Number(l))}`} contentStyle={tipStyle} />
        <Legend wrapperStyle={{ fontSize: 13, paddingTop: 16 }} />
        <Line isAnimationActive={false} dataKey="rev" name="Revenue" stroke={C.purple} strokeWidth={2} dot={false} />
        <Line isAnimationActive={false} dataKey="cost" name="Total cost" stroke={C.orange} strokeWidth={2} dot={false} type="stepAfter" />
        {breakEven > 0 && <ReferenceLine x={breakEven} stroke={C.green} strokeDasharray="0" label={{ value: `Break-even ${m(breakEven)}`, position: "insideTopLeft", fontSize: 12, fill: "#1E6B4B", offset: 8 }} />}
        <ReferenceLine x={target} stroke="#8C85A8" label={{ value: "Target", position: "insideBottomRight", fontSize: 12, fill: "#5E5878", offset: 8 }} />
        {breakEven > 0 && <ReferenceDot x={breakEven} y={breakEven} r={5} fill={C.green} stroke="#fff" strokeWidth={2} />}
      </LineChart>
    </Frame>
  );
}

/** Revenue target vs what the current team can deliver. */
export function Capacity({ data }: { data: { year: number; revenue: number; capacity: number }[] }) {
  return (
    <Frame height={300}>
      <ComposedChart data={data} margin={{ left: 0, right: 24, top: 16, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke={GRID} />
        <XAxis dataKey="year" tick={AXIS} axisLine={false} tickLine={false} />
        <YAxis tick={AXIS} tickFormatter={axisSar} axisLine={false} tickLine={false} width={48} />
        <Tooltip formatter={(v) => m(Number(v))} contentStyle={tipStyle} cursor={{ fill: "rgba(91,75,196,.06)" }} />
        <Legend wrapperStyle={{ fontSize: 13 }} />
        <Bar isAnimationActive={false} dataKey="revenue" name="Revenue target" fill={C.purple} radius={radius} barSize={32} />
        <Line isAnimationActive={false} dataKey="capacity" name="Current team capacity" stroke={C.orange} strokeWidth={2} dot={{ r: 4, fill: C.orange, stroke: "#fff", strokeWidth: 2 }} />
      </ComposedChart>
    </Frame>
  );
}

/** Team size by year: core FTE, added consultants, added support roles. */
export function Headcount({ data }: { data: { year: number; core: number; consultants: number; support: number }[] }) {
  const f = (v: number) => `${Number(v).toFixed(2).replace(/\.00$/, "")} FTE`;
  return (
    <Frame height={300}>
      <BarChart data={data} margin={{ left: 0, right: 16, top: 16, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke={GRID} />
        <XAxis dataKey="year" tick={AXIS} axisLine={false} tickLine={false} />
        <YAxis tick={AXIS} axisLine={false} tickLine={false} width={36} allowDecimals={false} />
        <Tooltip formatter={(v) => f(Number(v))} contentStyle={tipStyle} cursor={{ fill: "rgba(91,75,196,.06)" }} />
        <Legend wrapperStyle={{ fontSize: 13 }} />
        <Bar isAnimationActive={false} dataKey="core" name="Initial team (2 permanent + shared FTE)" stackId="h" fill={C.purple} stroke="#fff" strokeWidth={2} barSize={40} />
        <Bar isAnimationActive={false} dataKey="consultants" name="Added consultants" stackId="h" fill={C.blue} stroke="#fff" strokeWidth={2} barSize={40} />
        <Bar isAnimationActive={false} dataKey="support" name="Added manager / BD / PMO" stackId="h" fill={C.orange} stroke="#fff" strokeWidth={2} barSize={40} radius={radius} />
      </BarChart>
    </Frame>
  );
}

/** Revenue by year for each scenario. */
export function ScenarioLines({ data, names }: { data: Record<string, number>[]; names: { key: string; name: string }[] }) {
  const colors = [C.orange, C.purple, C.green, C.blue, C.magenta];
  return (
    <Frame height={300}>
      <LineChart data={data} margin={{ left: 0, right: 24, top: 16, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke={GRID} />
        <XAxis dataKey="year" tick={AXIS} axisLine={false} tickLine={false} />
        <YAxis tick={AXIS} tickFormatter={axisSar} axisLine={false} tickLine={false} width={48} />
        <Tooltip formatter={(v) => m(Number(v))} contentStyle={tipStyle} />
        <Legend wrapperStyle={{ fontSize: 13 }} />
        <ReferenceLine y={0} stroke="#8C85A8" />
        {names.map((n, i) => (
          <Line isAnimationActive={false} key={n.key} dataKey={n.key} name={n.name} stroke={colors[i % colors.length]} strokeWidth={2} dot={{ r: 4, fill: colors[i % colors.length], stroke: "#fff", strokeWidth: 2 }} />
        ))}
      </LineChart>
    </Frame>
  );
}

/** Indicative fee range per service (floating bar from low to high). */
export function FeeRange({ data }: { data: { label: string; low: number; high: number }[] }) {
  const rows = data.map((d) => ({ ...d, range: [d.low, d.high] }));
  return (
    <Frame height={data.length * 52 + 40}>
      <BarChart data={rows} layout="vertical" margin={{ left: 8, right: 24, top: 4, bottom: 4 }}>
        <CartesianGrid horizontal={false} stroke={GRID} />
        <XAxis type="number" tick={AXIS} tickFormatter={axisSar} axisLine={false} tickLine={false} />
        <YAxis type="category" dataKey="label" width={230} tick={AXIS} axisLine={false} tickLine={false} />
        <Tooltip formatter={(v) => (Array.isArray(v) ? `${m(Number(v[0]))} – ${m(Number(v[1]))}` : m(Number(v)))} contentStyle={tipStyle} cursor={{ fill: "rgba(91,75,196,.06)" }} />
        <Bar isAnimationActive={false} dataKey="range" name="Indicative fee range" fill={C.blue} radius={4} barSize={18} />
      </BarChart>
    </Frame>
  );
}

/** Competitor positioning: AI delivery depth (x) vs price level (y). Nabeh highlighted. */
export function Positioning({ data }: { data: { name: string; x: number; y: number; z: number; nabeh: boolean }[] }) {
  return (
    <Frame height={360}>
      <ScatterChart margin={{ left: 0, right: 30, top: 20, bottom: 20 }}>
        <CartesianGrid stroke={GRID} />
        <XAxis type="number" dataKey="x" name="AI delivery depth" domain={[0.5, 5.5]} ticks={[1, 2, 3, 4, 5]} tick={AXIS} label={{ value: "AI delivery depth (1–5)", position: "insideBottom", offset: -10, fontSize: 12, fill: "#5E5878" }} />
        <YAxis type="number" dataKey="y" name="Price level" domain={[0.5, 5.5]} ticks={[1, 2, 3, 4, 5]} tick={AXIS} width={40} label={{ value: "Price level (1–5)", angle: -90, position: "insideLeft", fontSize: 12, fill: "#5E5878" }} />
        <ZAxis type="number" dataKey="z" range={[140, 420]} name="Local presence" />
        <Tooltip contentStyle={tipStyle} formatter={(v, n) => [v, n]} labelFormatter={() => ""} />
        <Scatter isAnimationActive={false} data={data} name="Providers">
          {data.map((d, i) => <Cell key={i} fill={d.nabeh ? C.purple : C.blue} fillOpacity={d.nabeh ? 1 : 0.55} stroke="#fff" strokeWidth={2} />)}
          <LabelList dataKey="name" position="top" offset={14} style={{ fontSize: 11.5, fill: "#2B2547" }} />
        </Scatter>
      </ScatterChart>
    </Frame>
  );
}
