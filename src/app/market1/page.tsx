import Link from "next/link";
import { loadInputs, loadEntityStats, loadSectorSpend } from "@/lib/data";
import { market1 } from "@/lib/model";
import { sarM, sar, num, pct } from "@/lib/format";
import { PageHeader, Card, Note } from "@/components/ui";
import { HBar } from "@/components/charts";

export const dynamic = "force-dynamic";

export default async function Market1() {
  const [inp, stats, spend] = await Promise.all([loadInputs(), loadEntityStats(), loadSectorSpend()]);
  const sectors = [...new Set(stats.map((r) => r.sector))];
  const universe = sectors.map((sector) => ({ sector, universe: stats.filter((r) => r.sector === sector).reduce((a, r) => a + (r.minCount + r.maxCount) / 2, 0) }));
  const mk = market1(inp.settings, universe, spend);
  const avgSpend = mk.selectedAccounts ? mk.tam / mk.selectedAccounts : 0;

  const layers = [
    { key: "tam", label: "TAM", name: "Total addressable market", value: mk.tam, calc: `${num(mk.selectedAccounts)} accounts × ${sar(avgSpend)}`, def: "All target accounts in Saudi Arabia" },
    { key: "sam", label: "SAM", name: "Serviceable addressable market", value: mk.sam, calc: `${num(mk.samAccounts)} accounts × ${sar(mk.blendedSpend)}`, def: "Accounts Nabeh can serve at first" },
    { key: "som", label: "SOM", name: "Serviceable obtainable market (2030)", value: mk.som, calc: `${num(mk.somPct)}% × SAM`, def: "Nabeh’s target share by 2030" },
  ];

  return (
    <>
      <PageHeader eyebrow="Market opportunity1" title="Market size in Saudi Arabia" lead={<>A simple, account-based view built on the Saudi entities data from the first page. <Link href="/">See the entity numbers →</Link></>} />

      <h2 className="m1-step"><span>1</span>Target accounts by sector</h2>
      <Card>
        <HBar data={mk.segments.map((g) => ({ label: g.name, value: g.selectedAccounts }))} format="num" color="#3A93D9" />
        <Note>{num(mk.selectedAccounts)} target accounts in total, split by each sector’s share of all Saudi entities.</Note>
      </Card>

      <h2 className="m1-step"><span>2</span>Average annual service value per account</h2>
      <div className="m1-avg-row">
        <div className="m1-avg">
          <span className="m1-avg-label">Average per account, per year</span>
          <span className="m1-avg-value">{sar(avgSpend)}</span>
          <span className="m1-avg-sub">= TAM {sarM(mk.tam)} ÷ {num(mk.selectedAccounts)} accounts</span>
        </div>
        <Card>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Sector</th><th className="n">Accounts</th><th className="n">Spend / account</th><th className="n">Total</th></tr></thead>
              <tbody>
                {mk.segments.map((g) => (
                  <tr key={g.name}><td>{g.name}</td><td className="n">{num(g.selectedAccounts)}</td><td className="n">{sar(g.spendPerAccount)}</td><td className="n">{sarM(g.tam)}</td></tr>
                ))}
                <tr className="total"><td>Total</td><td className="n">{num(mk.selectedAccounts)}</td><td className="n">{sar(avgSpend)}</td><td className="n">{sarM(mk.tam)}</td></tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <h2 className="m1-step"><span>3</span>TAM, SAM and SOM</h2>
      <div className="m1-layers">
        {layers.map((l) => (
          <div key={l.key} className={`m1-layer m1-${l.key}`}>
            <span className="m1-layer-tag">{l.label}</span>
            <span className="m1-layer-name">{l.name}</span>
            <span className="m1-layer-value">{sarM(l.value)}</span>
            <span className="m1-layer-def">{l.def}</span>
            <span className="m1-layer-calc">{l.calc}</span>
          </div>
        ))}
      </div>
      <Note>SAM is {pct(mk.sam / mk.tam)} of TAM and SOM is {pct(mk.som / mk.tam, 1)} of TAM. All numbers are planning assumptions and can be changed under Settings → Market opportunity1.</Note>
    </>
  );
}
