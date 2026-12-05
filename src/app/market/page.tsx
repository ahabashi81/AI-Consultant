import { loadInputs } from "@/lib/data";
import { market } from "@/lib/model";
import { sarM, sar, num, pct } from "@/lib/format";
import { drivers, sources } from "@/lib/content";
import { PageHeader, Stat, Card, Tag, Note } from "@/components/ui";
import { HBar } from "@/components/charts";

export const dynamic = "force-dynamic";

export default async function Market() {
  const inp = await loadInputs();
  const mk = market(inp);
  const src = (id: string) => sources.find((s) => s.id === id);

  return (
    <>
      <PageHeader eyebrow="Market opportunity" title="TAM, SAM and SOM in Saudi Arabia" lead="A bottom-up, account-based estimate of annual spend on AI advisory and consulting across government, large private-sector and selected medium-sized organizations. Hardware, licences and pure implementation are excluded." />

      <div className="grid g4">
        <Stat label="Target universe" value={num(mk.fullUniverse)} sub="accounts in the full list" />
        <Stat label="TAM" value={sarM(mk.tam)} sub={`${num(mk.selectedAccounts)} selected accounts`} />
        <Stat label="SAM" value={sarM(mk.sam)} sub={`${num(mk.samAccounts)} × ${sar(inp.settings.blendedSpend)}`} />
        <Stat label="SOM (2030)" value={sarM(mk.som)} sub={`${num(mk.somPct)}% × SAM`} />
      </div>

      <div className="grid g2">
        <Card title="Annual TAM by segment" subtitle="Selected accounts × assumed annual consulting spend per account">
          <HBar data={mk.segments.map((g) => ({ label: g.name, value: g.tam }))} />
        </Card>
        <Card title="Accounts: full universe vs selected for TAM">
          <HBar data={mk.segments.map((g) => ({ label: g.name, value: g.selectedAccounts }))} format="num" color="#3A93D9" />
          <Note>{num(mk.selectedAccounts)} of {num(mk.fullUniverse)} accounts ({pct(mk.selectedAccounts / mk.fullUniverse)}) are used in the sizing model. The {num(inp.settings.existingCustomers)} existing Nabeh customers may overlap and are not added on top.</Note>
        </Card>
      </div>

      <Card title="Bottom-up sizing" className="stack">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Segment</th><th className="n">Full universe</th><th className="n">Selected</th><th className="n">Spend / account</th><th className="n">Annual TAM</th><th className="n">Share</th><th>Selection rationale</th></tr></thead>
            <tbody>
              {mk.segments.map((g) => (
                <tr key={g.id}><td><b>{g.name}</b></td><td className="n">{num(g.fullUniverse)}</td><td className="n">{num(g.selectedAccounts)}</td><td className="n">{sar(g.spendPerAccount)}</td><td className="n">{sarM(g.tam)}</td><td className="n">{pct(g.tam / mk.tam)}</td><td>{g.rationale}</td></tr>
              ))}
              <tr className="total"><td>Total</td><td className="n">{num(mk.fullUniverse)}</td><td className="n">{num(mk.selectedAccounts)}</td><td className="n">—</td><td className="n">{sarM(mk.tam)}</td><td className="n">100%</td><td></td></tr>
            </tbody>
          </table>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Layer</th><th>Definition</th><th>Calculation</th><th className="n">Annual value</th></tr></thead>
            <tbody>
              <tr><td><b>TAM</b></td><td>All {num(mk.selectedAccounts)} selected target accounts</td><td>Segment-based estimate</td><td className="n">{sarM(mk.tam)}</td></tr>
              <tr><td><b>SAM</b></td><td>{num(mk.samAccounts)} accounts initially serviceable by Nabeh</td><td>{num(mk.samAccounts)} × blended {sar(inp.settings.blendedSpend)}</td><td className="n">{sarM(mk.sam)}</td></tr>
              <tr><td><b>SOM by 2030</b></td><td>Nabeh target capture of {num(mk.somPct)}% of SAM</td><td>{num(mk.somPct)}% × {sarM(mk.sam)}</td><td className="n">{sarM(mk.som)}</td></tr>
            </tbody>
          </table>
        </div>
        <Note><Tag kind="study">Study</Tag> All spend-per-account and account figures are indicative planning assumptions from the study, not published market statistics. SAM is {pct(mk.sam / mk.tam)} of TAM; SOM is {pct(mk.som / mk.tam, 1)} of TAM.</Note>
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
