import Link from "next/link";
import { loadInputs, loadOfferings, loadEntityStats, loadSamCore, loadEntities } from "@/lib/data";
import { num, pct } from "@/lib/format";
import { PageHeader, Card, Stat } from "@/components/ui";
import { HBar } from "@/components/charts";

export const dynamic = "force-dynamic";

export default async function Overview() {
  const [inp, offerings, stats, sam, entities] = await Promise.all([loadInputs(), loadOfferings(), loadEntityStats(), loadSamCore(), loadEntities()]);
  const avg = (r: { minCount: number; maxCount: number }) => (r.minCount + r.maxCount) / 2;
  const tot = (rows: { minCount: number; maxCount: number }[]) => ({ min: rows.reduce((a, r) => a + r.minCount, 0), max: rows.reduce((a, r) => a + r.maxCount, 0), avg: rows.reduce((a, r) => a + avg(r), 0) });
  const st = tot(stats);
  const sm = tot(sam);
  const sectors = [...new Set(stats.map((r) => r.sector))].map((s) => ({ label: s, value: stats.filter((r) => r.sector === s).reduce((a, r) => a + avg(r), 0) }));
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
      <p className="section-sub">Target entities in Saudi Arabia (2026) and Nabeh&apos;s existing customer base. <Link href="/entities">See all entities and references →</Link></p>
      <div className="grid g4">
        <Stat label="Entities in Saudi Arabia" value={range(st.min, st.max)} sub={`≈ ${num(st.avg)} on average · ${stats.length} categories`} />
        <Stat label="High-purchasing-power core" value={range(sm.min, sm.max)} sub={`≈ ${num(sm.avg)} on average · ${pct(st.avg ? sm.avg / st.avg : 0)} of all entities`} />
        <Stat label="Named priority entities" value={num(entities.length)} sub={`${new Set(entities.map((e) => e.sector)).size} sectors · see directory`} />
        <Stat label="Existing Nabeh customers" value={num(customers)} sub="Warm channel for cross-selling" />
      </div>
      <div className="grid g2">
        <Card title="Entities by sector" subtitle="All registered entities, average of min and max">
          <HBar data={sectors} format="num" />
        </Card>
        <Card title="High-purchasing-power core by sector" subtitle="Entities Nabeh can realistically pursue, average of min and max">
          <HBar data={sam.map((r) => ({ label: r.sector, value: avg(r) }))} format="num" color="#3A93D9" />
        </Card>
      </div>
      <div className="grid g2">
        <Card title="High-purchasing-power core: detail">
          <div className="table-wrap">
            <table>
              <thead><tr><th>Sector</th><th className="n">Min</th><th className="n">Max</th><th className="n">Average</th><th className="n">Share</th></tr></thead>
              <tbody>
                {sam.map((r) => <tr key={r.id}><td>{r.sector}</td><td className="n">{num(r.minCount)}</td><td className="n">{num(r.maxCount)}</td><td className="n">{num(avg(r))}</td><td className="n">{pct(sm.avg ? avg(r) / sm.avg : 0)}</td></tr>)}
                <tr className="total"><td>Total</td><td className="n">{num(sm.min)}</td><td className="n">{num(sm.max)}</td><td className="n">{num(sm.avg)}</td><td className="n">100%</td></tr>
              </tbody>
            </table>
          </div>
        </Card>
        <div className="customers-card" style={{ alignSelf: "start" }}>
          <span className="eyebrow">Existing Nabeh customers</span>
          <div className="customers-num">{num(customers)}</div>
          <p>Current customer relationships with large and medium-sized organizations: a warm channel for cross-selling consulting, early reference engagements and introductions.</p>
          <ul className="clean">
            <li>May overlap with the target entities, so they are not counted twice.</li>
            <li>Treated as a commercial advantage, not as guaranteed revenue.</li>
            <li>First step: segment them by sector, size, AI maturity and relationship strength.</li>
          </ul>
          <p className="note" style={{ color: "rgba(255,255,255,.75)" }}><Link href="/go-to-market" style={{ color: "#fff" }}>See the sales funnel from existing customers →</Link></p>
        </div>
      </div>
    </>
  );
}
