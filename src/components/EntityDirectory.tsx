"use client";
import { useMemo, useState } from "react";
import type { EntityRow } from "@/lib/data";

export default function EntityDirectory({ entities, sectors }: { entities: EntityRow[]; sectors: string[] }) {
  const [q, setQ] = useState("");
  const [sector, setSector] = useState("");
  const [priority, setPriority] = useState("");
  const priorities = useMemo(() => [...new Set(entities.map((e) => e.priority))], [entities]);
  const rows = entities.filter((e) =>
    (!sector || e.sector === sector) && (!priority || e.priority === priority) &&
    (!q || [e.name, e.classification, e.domain, e.useCases].join(" ").toLowerCase().includes(q.toLowerCase())));
  const host = (u: string) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return u; } };

  return (
    <section className="card">
      <div className="filters no-print">
        <input type="text" placeholder="ابحث بالاسم أو المجال أو حالة الاستخدام…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="بحث" />
        <select value={sector} onChange={(e) => setSector(e.target.value)} aria-label="القطاع">
          <option value="">كل القطاعات</option>
          {sectors.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={priority} onChange={(e) => setPriority(e.target.value)} aria-label="الأولوية">
          <option value="">كل الأولويات</option>
          {priorities.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
        <span className="filter-count">{rows.length} من {entities.length}</span>
      </div>
      <div className="table-wrap">
        <table>
          <thead><tr><th>#</th><th>اسم الجهة / الشركة</th><th>القطاع</th><th>التصنيف المؤسسي</th><th>المجال / النشاط</th><th>أبرز حالات استخدام الذكاء الاصطناعي</th><th>الأولوية</th><th>الموقع</th></tr></thead>
          <tbody>
            {rows.map((e, i) => (
              <tr key={e.id}>
                <td>{i + 1}</td>
                <td><b>{e.name}</b></td>
                <td>{e.sector.replace(/^\d+\.\s*/, "")}</td>
                <td>{e.classification}</td>
                <td>{e.domain}</td>
                <td>{e.useCases}</td>
                <td><span className={`tag ${e.priority.includes("جداً") ? "tag-study" : /Tier 2/.test(e.priority) ? "tag-neutral" : "tag-external"}`}>{e.priority}</span></td>
                <td>{e.website ? <a href={e.website} target="_blank" rel="noreferrer" dir="ltr">{host(e.website)}</a> : ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
