import { loadEntities, loadEntityStats } from "@/lib/data";
import { num } from "@/lib/format";
import { sectorEn, priorityEn } from "@/lib/entity-labels";
import EntityDirectory from "@/components/EntityDirectory";
import { HBar } from "@/components/charts";
import { Card, Stat, PageHeader, Note } from "@/components/ui";
import { all, type Table } from "@/lib/db";
import { isAuthed } from "@/lib/auth";
import EditTable from "../EditTable";

export const dynamic = "force-dynamic";

export default async function Entities({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const sp = await searchParams;
  const authed = await isAuthed();
  const [entities, stats] = await Promise.all([loadEntities(true), loadEntityStats(true).then((rs) => rs.map((r) => (r.sector === "Telecom" ? { ...r, sector: "Telecom & technology" } : r)))]);
  const sectors = [...new Set(entities.map((e) => e.sector))];
  const priorities = [...new Set(entities.map((e) => e.priority))];
  const tier1 = entities.filter((e) => /Tier 1/i.test(e.priority)).length;
  const tier2 = entities.filter((e) => /Tier 2/i.test(e.priority)).length;
  const fromLists = entities.length - tier1 - tier2;
  const veryHigh = entities.filter((e) => e.priority.includes("جداً")).length;
  const bySector = sectors.map((s) => ({ label: sectorEn(s), value: entities.filter((e) => e.sector === s).length }));
  const avg = (r: { minCount: number; maxCount: number }) => (r.minCount + r.maxCount) / 2;
  const tMin = stats.reduce((a, r) => a + r.minCount, 0), tMax = stats.reduce((a, r) => a + r.maxCount, 0), tAvg = stats.reduce((a, r) => a + avg(r), 0);

  return (
    <>
      <PageHeader eyebrow="Saudi market" title="Entities in Saudi Arabia" lead="Named target entities for Nabeh's AI consulting services in the Saudi market (2026): Nabeh's 92 priority entities plus entities from public lists (ministries, authorities, PIF portfolio, banks, insurers and Tadawul-listed companies), each with its source." />

      <div className="grid g4">
        <Stat label="Named entities" value={num(entities.length)} sub={`Across ${sectors.length} sectors`} />
        <Stat label="Tier 1 priority" value={num(tier1)} sub={`${num(veryHigh)} rated very high`} />
        <Stat label="Tier 2 priority" value={num(tier2)} sub={`Medium to high · ${num(fromLists)} more from public lists`} />
        <Stat label="Largest sector" value={[...bySector].sort((a, b) => b.value - a.value)[0]?.label ?? "-"} />
      </div>

      <div className="grid g2">
        <Card title="Named entities by sector">
          <HBar data={bySector} format="num" />
        </Card>
        <Card title="Named entities by priority">
          <HBar data={priorities.map((p) => ({ label: priorityEn(p), value: entities.filter((e) => e.priority === p).length }))} format="num" color="#3A93D9" />
        </Card>
      </div>

      <EntityDirectory entities={entities.map((e) => ({ ...e, sectorLabel: sectorEn(e.sector), priorityLabel: priorityEn(e.priority) }))} />

      <div style={{ height: 18 }} />
      <Card title="Entities by category and references" subtitle="Market totals shown on the home page, with the official reference for each category">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Sector</th><th>Category</th><th className="n">Min</th><th className="n">Max</th><th className="n">Average</th><th>Reference</th></tr></thead>
            <tbody>
              {stats.map((r) => (
                <tr key={r.id}><td>{r.sector}</td><td><b>{r.subcategory}</b></td><td className="n">{num(r.minCount)}</td><td className="n">{num(r.maxCount)}</td><td className="n">{num(avg(r))}</td><td>{r.url ? <a href={r.url} target="_blank" rel="noreferrer">{r.source}</a> : r.source}</td></tr>
              ))}
              <tr className="total"><td colSpan={2}>Total</td><td className="n">{num(tMin)}</td><td className="n">{num(tMax)}</td><td className="n">{num(tAvg)}</td><td></td></tr>
            </tbody>
          </table>
        </div>
        <Note>Source: Nabeh&apos;s Saudi AI market target summary and entities directory (2026), compiled from the official references listed. Edit in the table below.</Note>
      </Card>

      <div style={{ height: 18 }} />
      {sp.saved && <div className="flash">Saved.</div>}
      {authed ? <EditTable k="entity" rows={all("entity" as Table)} /> : <Card title="Edit the entities"><p style={{ margin: 0 }}>Sign in on the <a href="/settings">Model inputs</a> tab to add or edit entities.</p></Card>}
    </>
  );
}
