import Link from "next/link";
import { loadInputs, loadOfferings, loadEntityStats, loadSamCore, loadEntities } from "@/lib/data";
import { market } from "@/lib/model";
import { num, pct } from "@/lib/format";
import { PageHeader, Card, Stat, Tag, Note } from "@/components/ui";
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
  const mk = market(inp);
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
      <p className="section-sub">Target companies by classification and Nabeh&apos;s existing customer base.</p>
      <div className="grid g4">
        <Stat label="Target companies" value={num(mk.fullUniverse)} sub={`${num(mk.selectedAccounts)} selected for market sizing`} />
        {mk.segments.map((g) => (
          <Stat key={g.id} label={g.name} value={num(g.fullUniverse)} sub={`${pct(mk.fullUniverse ? g.fullUniverse / mk.fullUniverse : 0)} of total · ${num(g.selectedAccounts)} selected`} />
        ))}
      </div>

      <div className="grid g2">
        <Card title="Target companies by classification" subtitle="Full target universe from the feasibility study">
          <HBar data={mk.segments.map((g) => ({ label: g.name, value: g.fullUniverse }))} format="num" />
          <div className="table-wrap">
            <table>
              <thead><tr><th>Classification</th><th className="n">Companies</th><th className="n">Selected for sizing</th><th className="n">Share</th></tr></thead>
              <tbody>
                {mk.segments.map((g) => <tr key={g.id}><td><b>{g.name}</b></td><td className="n">{num(g.fullUniverse)}</td><td className="n">{num(g.selectedAccounts)}</td><td className="n">{pct(mk.fullUniverse ? g.fullUniverse / mk.fullUniverse : 0)}</td></tr>)}
                <tr className="total"><td>Total</td><td className="n">{num(mk.fullUniverse)}</td><td className="n">{num(mk.selectedAccounts)}</td><td className="n">100%</td></tr>
              </tbody>
            </table>
          </div>
          <Note><Tag kind="study">Study</Tag> Planning estimates supplied for the study; to be validated and deduplicated before external use.</Note>
        </Card>
        <div className="customers-card" style={{ alignSelf: "start" }}>
          <span className="eyebrow">Existing Nabeh customers</span>
          <div className="customers-num">{num(customers)}</div>
          <p>Current customer relationships with large and medium-sized organizations: a warm channel for cross-selling consulting, early reference engagements and introductions.</p>
          <ul className="clean">
            <li>May overlap with the {num(mk.fullUniverse)} target companies, so they are not counted twice.</li>
            <li>Treated as a commercial advantage, not as guaranteed revenue.</li>
            <li>First step: segment them by sector, size, AI maturity and relationship strength.</li>
          </ul>
          <p className="note" style={{ color: "rgba(255,255,255,.75)" }}><Link href="/go-to-market" style={{ color: "#fff" }}>See the sales funnel from existing customers →</Link></p>
        </div>
      </div>
      <h2 className="section-title" style={{ marginTop: 30 }}>Target entities in Saudi Arabia (2026)</h2>
      <p className="section-sub">Registered entities by sector and the high-purchasing-power core Nabeh can realistically pursue. <Link href="/entities">See the named entities directory →</Link></p>
      <div className="grid g4">
        <Stat label="Entities across all categories" value={range(st.min, st.max)} sub={`≈ ${num(st.avg)} on average · ${stats.length} categories`} />
        <Stat label="High-purchasing-power core (SAM)" value={range(sm.min, sm.max)} sub={`≈ ${num(sm.avg)} on average · ${sam.length} sectors`} />
        <Stat label="Core as share of all entities" value={pct(st.avg ? sm.avg / st.avg : 0)} sub="Average core ÷ average total" />
        <Stat label="Named entities in directory" value={num(entities.length)} sub={`${new Set(entities.map((e) => e.sector)).size} sectors · priority targets`} />
      </div>
      {Math.abs(sm.avg - mk.samAccounts) / (mk.samAccounts || 1) < 0.1 && (
        <div className="callout">
          <strong>Cross-check:</strong> the high-purchasing-power core of ≈{num(sm.avg)} entities is consistent with the study&apos;s SAM of {num(mk.samAccounts)} serviceable accounts.
        </div>
      )}
      <div className="grid g2">
        <Card title="Entities by sector" subtitle="Average of min and max per sector">
          <HBar data={sectors} format="num" />
        </Card>
        <Card title="High-purchasing-power core (SAM) by sector" subtitle="Average target entities per sector">
          <HBar data={sam.map((r) => ({ label: r.sector, value: avg(r) }))} format="num" color="#3A93D9" />
          <div className="table-wrap">
            <table>
              <thead><tr><th>Sector</th><th className="n">Min</th><th className="n">Max</th><th className="n">Average</th><th className="n">Share</th></tr></thead>
              <tbody>
                {sam.map((r) => <tr key={r.id}><td>{r.sector}</td><td className="n">{num(r.minCount)}</td><td className="n">{num(r.maxCount)}</td><td className="n">{num(avg(r))}</td><td className="n">{pct(sm.avg ? avg(r) / sm.avg : 0)}</td></tr>)}
                <tr className="total"><td>Total SAM core</td><td className="n">{num(sm.min)}</td><td className="n">{num(sm.max)}</td><td className="n">{num(sm.avg)}</td><td className="n">100%</td></tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>
      <Card title="Entities by category">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Sector</th><th>Category</th><th className="n">Min</th><th className="n">Max</th><th className="n">Average</th><th>Reference</th></tr></thead>
            <tbody>
              {stats.map((r) => (
                <tr key={r.id}><td>{r.sector}</td><td><b>{r.subcategory}</b></td><td className="n">{num(r.minCount)}</td><td className="n">{num(r.maxCount)}</td><td className="n">{num(avg(r))}</td><td>{r.url ? <a href={r.url} target="_blank" rel="noreferrer">{r.source}</a> : r.source}</td></tr>
              ))}
              <tr className="total"><td colSpan={2}>Total</td><td className="n">{num(st.min)}</td><td className="n">{num(st.max)}</td><td className="n">{num(st.avg)}</td><td></td></tr>
            </tbody>
          </table>
        </div>
        <Note>Source: Nabeh&apos;s Saudi AI market target summary (2026), compiled from the official references listed. Edit in Settings → Saudi entities by category.</Note>
      </Card>
    </>
  );
}
