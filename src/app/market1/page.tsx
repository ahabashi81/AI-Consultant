import Link from "next/link";
import { loadInputs, loadEntityStats, loadSectorSpend } from "@/lib/data";
import { market1 } from "@/lib/model";
import { sarM, sar, num, pct } from "@/lib/format";
import { drivers, sources } from "@/lib/content";
import { PageHeader, Stat, Card, Tag, Note } from "@/components/ui";
import { HBar } from "@/components/charts";

export const dynamic = "force-dynamic";

export default async function Market1() {
  const [inp, stats, spend] = await Promise.all([loadInputs(), loadEntityStats(), loadSectorSpend()]);
  const sectors = [...new Set(stats.map((r) => r.sector))];
  const universe = sectors.map((sector) => ({ sector, universe: stats.filter((r) => r.sector === sector).reduce((a, r) => a + (r.minCount + r.maxCount) / 2, 0) }));
  const mk = market1(inp.settings, universe, spend);
  const src = (id: string) => sources.find((s) => s.id === id);

  return (
    <>
      <PageHeader eyebrow="Market opportunity1" title="TAM, SAM and SOM in Saudi Arabia (entity-based)" lead={<>The same bottom-up, account-based method as the Market opportunity page, rebuilt on the Saudi entities data from the first page (excluding technology companies, cloud providers and systems integrators). The target is {num(inp.settings.m1Accounts)} accounts, about the average number of all entities, spread across sectors by their share. <Link href="/">See the entity numbers →</Link></>} />

      <div className="grid g4">
        <Stat label="Entities in Saudi Arabia" value={num(mk.fullUniverse)} sub="average of min and max, all sectors" />
        <Stat label="TAM" value={sarM(mk.tam)} sub={`${num(mk.selectedAccounts)} target accounts`} />
        <Stat label="SAM" value={sarM(mk.sam)} sub={`${num(mk.samAccounts)} × ${sar(mk.blendedSpend)}`} />
        <Stat label="SOM (2030)" value={sarM(mk.som)} sub={`${num(mk.somPct)}% × SAM`} />
      </div>

      <div className="grid g2">
        <Card title="Annual TAM by sector" subtitle="Target accounts × assumed annual consulting spend per account">
          <HBar data={mk.segments.map((g) => ({ label: g.name, value: g.tam }))} />
        </Card>
        <Card title="Target accounts by sector">
          <HBar data={mk.segments.map((g) => ({ label: g.name, value: g.selectedAccounts }))} format="num" color="#3A93D9" />
          <Note>{num(mk.selectedAccounts)} of {num(mk.fullUniverse)} entities ({pct(mk.selectedAccounts / mk.fullUniverse)}) are used in the sizing model, split by each sector’s share of all entities. The {num(inp.settings.existingCustomers)} existing Nabeh customers may overlap and are not added on top.</Note>
        </Card>
      </div>

      <Card title="Bottom-up sizing" className="stack">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Sector</th><th className="n">Entities (avg)</th><th className="n">Target accounts</th><th className="n">Spend / account</th><th className="n">Annual TAM</th><th className="n">Share</th><th>Selection rationale</th></tr></thead>
            <tbody>
              {mk.segments.map((g) => (
                <tr key={g.name}><td><b>{g.name}</b></td><td className="n">{num(g.fullUniverse)}</td><td className="n">{num(g.selectedAccounts)}</td><td className="n">{sar(g.spendPerAccount)}</td><td className="n">{sarM(g.tam)}</td><td className="n">{pct(g.tam / mk.tam)}</td><td>{g.rationale}</td></tr>
              ))}
              <tr className="total"><td>Total</td><td className="n">{num(mk.fullUniverse)}</td><td className="n">{num(mk.selectedAccounts)}</td><td className="n">—</td><td className="n">{sarM(mk.tam)}</td><td className="n">100%</td><td></td></tr>
            </tbody>
          </table>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Layer</th><th>Definition</th><th>Calculation</th><th className="n">Annual value</th></tr></thead>
            <tbody>
              <tr><td><b>TAM</b></td><td>All {num(mk.selectedAccounts)} target accounts</td><td>Segment-based estimate</td><td className="n">{sarM(mk.tam)}</td></tr>
              <tr><td><b>SAM</b></td><td>{num(mk.samAccounts)} accounts initially serviceable by Nabeh</td><td>{num(mk.samAccounts)} × blended {sar(mk.blendedSpend)}</td><td className="n">{sarM(mk.sam)}</td></tr>
              <tr><td><b>SOM by 2030</b></td><td>Nabeh target capture of {num(mk.somPct)}% of SAM</td><td>{num(mk.somPct)}% × {sarM(mk.sam)}</td><td className="n">{sarM(mk.som)}</td></tr>
            </tbody>
          </table>
        </div>
        <Note><Tag kind="study">Study</Tag> Entity counts come from the Saudi entities data (see the first page). Spend per account reuses the study’s segment levels and SAM uses the study’s 35% serviceable ratio; both are planning assumptions, editable under Settings → Market opportunity1. SAM is {pct(mk.sam / mk.tam)} of TAM; SOM is {pct(mk.som / mk.tam, 1)} of TAM.</Note>
      </Card>

      <h2 style={{ color: "var(--ink)", margin: "30px 0 6px" }}>Market drivers</h2>
      <p className="lead" style={{ marginTop: 0, marginBottom: 18 }}>External context researched in December 2026. Tailwinds support demand; headwinds shape how Nabeh should sell and price.</p>
      <div className="grid g3">
        {drivers.map((d) => {
          const s = src(d.source);
          return (
            <Card key={d.title}>
              <p style={{ margin: "0 0 8px" }}><Tag kind={d.impact === "Tailwind" ? "good" : "bad"}>{d.impact}</Tag></p>
              <h3 className="card-title">{d.title}</h3>
              <div className="driver-stat">{d.stat}</div>
              <span className="driver-stat-label">{d.statLabel}</span>
              <p style={{ margin: 0, fontSize: 14 }}>{d.body}</p>
              {s && <p className="note">Source: <a href={s.url} target="_blank" rel="noreferrer">{s.publisher}{s.date ? `, ${s.date}` : ""}</a></p>}
            </Card>
          );
        })}
      </div>
    </>
  );
}
