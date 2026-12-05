import Link from "next/link";
import { loadInputs, loadOfferings } from "@/lib/data";
import { market } from "@/lib/model";
import { num, pct } from "@/lib/format";
import { PageHeader, Card, Stat, Tag, Note } from "@/components/ui";
import { HBar } from "@/components/charts";

export const dynamic = "force-dynamic";

export default async function Overview() {
  const [inp, offerings] = await Promise.all([loadInputs(), loadOfferings()]);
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
    </>
  );
}
