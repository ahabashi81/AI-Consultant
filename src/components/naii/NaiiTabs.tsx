"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const T = [["/entry", "إدخال التقييم"], ["", "النتائج"], ["/report", "التقرير التفصيلي"], ["/executive", "التقرير التنفيذي"]];

export default function NaiiTabs({ id }: { id: number }) {
  const p = usePathname();
  return (
    <div className="n-tabs noprint">
      {T.map(([s, t], i) => { const h = `/naii-assessment/${id}${s}`; return <Link key={s} href={h} className={p === h ? "on" : ""}><em>{i + 1}</em>{t}</Link>; })}
    </div>
  );
}
