import Link from "next/link";
import { loadInputs, loadOfferings, loadEntityStats } from "@/lib/data";
import { num } from "@/lib/format";
import { PageHeader, Card, Stat } from "@/components/ui";
import { HBar } from "@/components/charts";

export const dynamic = "force-dynamic";

export default async function Overview() {
  const [inp, offerings, stats] = await Promise.all([loadInputs(), loadOfferings(), loadEntityStats()]);
  const avg = (r: { minCount: number; maxCount: number }) => (r.minCount + r.maxCount) / 2;
  const tot = (rows: { minCount: number; maxCount: number }[]) => ({ min: rows.reduce((a, r) => a + r.minCount, 0), max: rows.reduce((a, r) => a + r.maxCount, 0), avg: rows.reduce((a, r) => a + avg(r), 0) });
  const st = tot(stats);
  const sectors = [...new Set(stats.map((r) => r.sector))].map((s) => ({ label: s, value: stats.filter((r) => r.sector === s).reduce((a, r) => a + avg(r), 0) }));
  const sectorRefs = sectors.map((s) => {
    const seen = new Map<string, string>();
    stats.filter((r) => r.sector === s.label && r.source).forEach((r) => { if (!seen.has(r.source)) seen.set(r.source, r.url ?? ""); });
    return { sector: s.label, refs: [...seen].map(([source, url]) => ({ source, url })) };
  });
  const range = (a: number, b: number) => (a === b ? num(a) : `${num(a)}–${num(b)}`);
  const customers = inp.settings.existingCustomers ?? 0;

  return (
    <>
      <PageHeader eyebrow="Nabeh AI Consulting" title="AI advisory that turns ambition into action" lead="Nabeh brings practical, delivery-informed AI consulting to government and private-sector organizations in Saudi Arabia, built on real AI project experience and long-standing client relationships." />

      <h2 className="section-title">Our consulting services</h2>
      <p className="section-sub">Hover over a service to see its scope.</p>
      <div className="grid g3">
        {offerings.map((o, i) => (
          <div key={o.id} className="svc-card" tabIndex={0} aria-describedby={`svc-hint-${o.id}`}>
            <span className="svc-num">{String(i + 1).padStart(2, "0")}</span>
            <h3>{o.name} <span className="svc-info" aria-hidden>ⓘ</span></h3>
            <p className="svc-summary">{o.summary}</p>
            <p className="svc-target"><span>Target clients</span>{o.targetClients}</p>
            <div className="svc-hint" role="tooltip" id={`svc-hint-${o.id}`}>
              <strong>Core scope</strong>
              {o.scope}
            </div>
          </div>
        ))}
      </div>

      <h2 className="section-title" style={{ marginTop: 30 }}>Who we serve</h2>
      <p className="section-sub">Target entities in Saudi Arabia (2026), excluding technology companies, cloud providers and systems integrators. <Link href="/entities">See all entities and references →</Link></p>
      <div className="grid g3">
        <Stat label="Entities in Saudi Arabia" value={range(st.min, st.max)} sub={`≈ ${num(st.avg)} on average · ${stats.length} categories`} />
        <Stat label="Sectors" value={num(sectors.length)} sub={sectors.map((s) => s.label).join(" · ")} />
        <Stat label="Existing Nabeh customers" value={num(customers)} sub="Warm channel for cross-selling" />
      </div>
      <Card title="Entities by sector" subtitle="Average of min and max per sector">
        <HBar data={sectors} format="num" />
        <div style={{ marginTop: 14, borderTop: "1px solid #E4E2F0", paddingTop: 12, fontSize: 13 }}>
          <strong style={{ display: "block", marginBottom: 6 }}>References</strong>
          {sectorRefs.map((g) => (
            <div key={g.sector} style={{ marginBottom: 4, lineHeight: 1.6 }}>
              <span style={{ color: "#6B6785" }}>{g.sector}: </span>
              {g.refs.map((r, i) => (
                <span key={r.source}>
                  {i > 0 && " · "}
                  {r.url ? <>{r.source} (<a href={r.url} target="_blank" rel="noreferrer">{r.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</a>)</> : r.source}
                </span>
              ))}
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
