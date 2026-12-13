"use client";
import { useMemo, useState } from "react";
import type { EntityRow } from "@/lib/data";

type Row = EntityRow & { sectorLabel: string; priorityLabel: string };

export default function EntityDirectory({ entities }: { entities: Row[] }) {
  const [q, setQ] = useState("");
  const [sector, setSector] = useState("");
  const [priority, setPriority] = useState("");
  const sectors = useMemo(() => [...new Set(entities.map((e) => e.sectorLabel))], [entities]);
  const priorities = useMemo(() => [...new Set(entities.map((e) => e.priorityLabel))], [entities]);
  const rows = entities.filter((e) =>
    (!sector || e.sectorLabel === sector) && (!priority || e.priorityLabel === priority) &&
    (!q || [e.name, e.classification, e.domain, e.useCases, e.website, e.source].join(" ").toLowerCase().includes(q.toLowerCase())));
  const host = (u: string) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return u; } };
  const tagFor = (p: string) => (p.startsWith("Very high") ? "tag-study" : /Tier/.test(p) ? (/Tier 2/.test(p) ? "tag-neutral" : "tag-external") : "tag-neutral");

  return (
    <section className="card">
      <h2 className="card-title">Entities directory</h2>
      <p className="card-sub">Nabeh's 92 priority entities are shown as provided (Arabic); entities added from public lists are in English with their source.</p>
      <div className="filters no-print">
        <input type="text" placeholder="Search by name, domain or use case…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" />
        <select value={sector} onChange={(e) => setSector(e.target.value)} aria-label="Sector">
          <option value="">All sectors</option>
          {sectors.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={priority} onChange={(e) => setPriority(e.target.value)} aria-label="Priority">
          <option value="">All priorities</option>
          {priorities.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
        <span className="filter-count">{rows.length} of {entities.length}</span>
      </div>
      <div className="table-wrap">
        <table className="entity-table">
          <thead><tr><th>#</th><th>Entity</th><th>Sector</th><th>Classification</th><th>Domain</th><th>Suggested AI use cases</th><th>Priority</th><th>Website</th><th>Source</th></tr></thead>
          <tbody>
            {rows.map((e, i) => (
              <tr key={e.id}>
                <td>{i + 1}</td>
                <td dir="auto"><b>{e.name}</b></td>
                <td>{e.sectorLabel}</td>
                <td dir="auto">{e.classification}</td>
                <td dir="auto">{e.domain}</td>
                <td dir="auto">{e.useCases}</td>
                <td><span className={`tag ${tagFor(e.priorityLabel)}`}>{e.priorityLabel}</span></td>
                <td>{e.website ? <a href={e.website} target="_blank" rel="noreferrer">{host(e.website)}</a> : ""}</td>
                <td>{e.sourceUrl ? <a href={e.sourceUrl} target="_blank" rel="noreferrer">{e.source}</a> : e.source}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
