"use client";

import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { sarFromUsdM, usdText } from "@/lib/ai-market-study2";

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

/** Market size per year (USD millions on the axis, as published), labels on the first and last published years. */
export function YearBars({ data, color, height = 340 }: { data: YearPoint[]; color: string; height?: number }) {
  const rows = data.map((d) => ({ ...d, label: d.published && (d.year === data[0].year || d.year === data[data.length - 1].year) ? d.usdM : null }));
  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer>
        <BarChart data={rows} margin={{ top: 28, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke={GRID} />
          <XAxis dataKey="year" tick={AXIS} axisLine={false} tickLine={false} />
          <YAxis tick={AXIS} axisLine={false} tickLine={false} width={56} tickFormatter={(v) => Number(v).toLocaleString("en-US")} />
          <Tooltip cursor={{ fill: "rgba(91,75,196,.06)" }} content={({ active, payload, label }) => {
            if (!active || !payload?.length) return null;
            const d = payload[0].payload as (typeof rows)[number];
            return <Tip title={String(label)} lines={[`USD ${d.usdM.toLocaleString("en-US", { maximumFractionDigits: 1 })} million`, sarFromUsdM(d.usdM), d.published ? "Published value" : "Estimate at the published growth rate"]} />;
          }} />
          <Bar dataKey="usdM" radius={[4, 4, 0, 0]} barSize={44} isAnimationActive={false}>
            {rows.map((d) => <Cell key={d.year} fill={color} fillOpacity={d.published ? 1 : 0.75} />)}
            <LabelList dataKey="label" position="top" formatter={(v) => (v == null ? "" : Number(v).toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 }))} style={{ fontSize: 13, fill: "#1F1A3A", fontWeight: 800 }} />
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
        <BarChart data={rows} margin={{ top: 30, right: 20, left: 20, bottom: 0 }}>
          <XAxis dataKey="year" tick={{ fontSize: 15, fill: "#2B2547", fontWeight: 700 }} axisLine={{ stroke: "#B9B4CC" }} tickLine={false} />
          <YAxis hide domain={[0, "dataMax"]} />
          <Tooltip cursor={{ fill: "rgba(91,75,196,.06)" }} content={({ active, payload, label }) => {
            if (!active || !payload?.length) return null;
            const d = payload[0].payload as (typeof rows)[number];
            return <Tip title={String(label)} lines={[`USD ${d.usdM.toLocaleString("en-US")} million (${usdText(d.usdM)})`, sarFromUsdM(d.usdM)]} />;
          }} />
          <Bar dataKey="usdM" barSize={90} isAnimationActive={false}>
            {rows.map((d) => <Cell key={d.year} fill={d.fill} />)}
            <LabelList dataKey="usdM" position="top" formatter={(v) => Number(v).toLocaleString("en-US", { maximumFractionDigits: 2 })} style={{ fontSize: 16, fontWeight: 800, fill: "#4A4560" }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
