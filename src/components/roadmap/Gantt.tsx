"use client";
import { useState, useTransition } from "react";
import { moveItem } from "@/app/ai-roadmap/actions";
import type { Lang } from "@/lib/roadmap/library";
import { NEXT_YEAR, num, type Lane } from "@/lib/roadmap/model";

export type Bar = { key: string; name: string; sub: string; quarter: number; duration: number; lane: Lane; late: boolean };
type Props = { lang: Lang; bars: Bar[]; perQuarter: number[]; laneName: Record<Lane, string>; laneColor: Record<Lane, string>; /** roadmap id: bars can be dragged */ moveId?: number };

export default function Gantt({ lang, bars, perQuarter, laneName, laneColor, moveId }: Props) {
  const ar = lang === "ar", drag = moveId !== undefined;
  const [held, setHeld] = useState<string | null>(null), [over, setOver] = useState<number | null>(null), [busy, start] = useTransition();
  const Q = ar ? ["الربع الأول", "الربع الثاني", "الربع الثالث", "الربع الرابع"] : ["Q1", "Q2", "Q3", "Q4"];
  const drop = (q: number) => {
    const k = held; setHeld(null); setOver(null);
    if (k && drag && bars.find((b) => b.key === k)?.quarter !== q) start(() => moveItem(moveId, k, q));
  };
  const zone = (q: number) => !drag ? {} : {
    onDragOver: (e: React.DragEvent) => { if (held) { e.preventDefault(); setOver(q); } },
    onDrop: (e: React.DragEvent) => { e.preventDefault(); drop(q); },
  };
  const bar = (b: Bar) => (
    <div key={b.key} className={"br" + (drag ? " mv" : "") + (held === b.key ? " held" : "") + (b.late ? " late" : "")} draggable={drag}
      onDragStart={(e) => { e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", b.key); setHeld(b.key); }} onDragEnd={() => { setHeld(null); setOver(null); }}
      style={{ "--c": laneColor[b.lane], gridColumn: b.quarter < NEXT_YEAR ? `${b.quarter} / span ${Math.min(b.duration, 5 - b.quarter)}` : undefined } as React.CSSProperties}>
      <strong>{b.late && "⚠ "}{b.name}</strong><small>{b.sub}</small>
    </div>
  );
  const now = bars.filter((b) => b.quarter < NEXT_YEAR), later = bars.filter((b) => b.quarter >= NEXT_YEAR);
  return (
    <div className={"gwrap" + (busy ? " busy" : "")}>
      <div className="gn"><span />{Q.map((q, i) => <div key={q} className={"qh" + (over === i + 1 ? " over" : "")} {...zone(i + 1)}>{q}</div>)}</div>
      {(["base", "tech", "use"] as Lane[]).map((l) => {
        const rows = now.filter((b) => b.lane === l).sort((a, b) => a.quarter - b.quarter || b.duration - a.duration);
        return rows.length === 0 ? null : (
          <div key={l} className="gn ln">
            <b style={{ color: laneColor[l] }}>{laneName[l]}</b>
            <div className="tr">
              {drag && <div className={"zones" + (held ? " on" : "")}>{[1, 2, 3, 4].map((q) => <div key={q} className={over === q ? "over" : ""} {...zone(q)} />)}</div>}
              {rows.map(bar)}
            </div>
          </div>
        );
      })}
      <div className="gn ct"><b>{ar ? "التكلفة (ريال)" : "Cost (SAR)"}</b>{perQuarter.map((v, i) => <div key={i}>{v ? num(v) : "—"}</div>)}</div>
      {(later.length > 0 || held) && (
        <div className={"later" + (over === NEXT_YEAR ? " over" : "")} {...zone(NEXT_YEAR)}><b>{ar ? "العام التالي" : "Next year"}</b><div>{later.map(bar)}</div></div>
      )}
    </div>
  );
}
