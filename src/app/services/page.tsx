import { loadInputs, pickScenario } from "@/lib/data";
import { serviceEconomics, project } from "@/lib/model";
import { sarM, sarK, num, pct } from "@/lib/format";
import { PageHeader, Stat, Card, Tag, Note, ScenarioTabs } from "@/components/ui";
import { FeeRange, HBar } from "@/components/charts";

export const dynamic = "force-dynamic";

export default async function Services({ searchParams }: { searchParams: Promise<{ s?: string }> }) {
  const sp = await searchParams;
  const inp = await loadInputs();
  const sc = pickScenario(inp, sp.s);
  const se = serviceEconomics(inp, sc.feeFactor);
  const p = project(inp, sc);
  const first = p.rows[0];
  const last = p.rows.at(-1)!;

  return (
    <>
      <PageHeader eyebrow="Service portfolio" title="Services and indicative pricing" lead="Six focused advisory offers, priced as fixed-scope engagements. Fees are indicative planning assumptions to be validated against Nabeh's past project values and competitor bids.">
        <ScenarioTabs scenarios={inp.scenarios} active={sc.key} path="/services" />
      </PageHeader>

      <div className="grid g4">
        <Stat label="Service lines" value={String(inp.services.length)} />
        <Stat label="Weighted average fee" value={sarK(se.avgDeal)} sub={`${sc.name} scenario (fee factor ×${sc.feeFactor})`} />
        <Stat label="Average duration" value={`${num(se.avgWeeks, 1)} weeks`} sub="Mix-weighted" />
        <Stat label={`Engagements ${first.year} → ${last.year}`} value={`${num(first.engagements, 0)} → ${num(last.engagements, 0)}`} sub="Revenue ÷ average fee" />
      </div>

      <div className="grid g2">
        <Card title="Indicative fee range per engagement" subtitle="Low to high, SAR">
          <FeeRange data={inp.services.map((s) => ({ label: s.name, low: s.feeLow * sc.feeFactor, high: s.feeHigh * sc.feeFactor }))} />
        </Card>
        <Card title={`Expected ${last.year} revenue by service`} subtitle="Revenue × planned service mix">
          <HBar data={se.rows.map((s) => ({ label: s.name, value: last.revenue * s.weight }))} color="#5B4BC4" />
        </Card>
      </div>

      <Card title="Portfolio detail">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Service line</th><th>Scope</th><th>Priority clients</th><th className="n">Fee range</th><th className="n">Weeks</th><th className="n">Mix</th><th className="n">Engagements {first.year}</th><th className="n">Engagements {last.year}</th></tr></thead>
            <tbody>
              {se.rows.map((s) => (
                <tr key={s.id}>
                  <td><b>{s.name}</b></td><td>{s.scope}</td><td>{s.priorityClients}</td>
                  <td className="n">{sarK(s.feeLow * sc.feeFactor)} – {sarK(s.feeHigh * sc.feeFactor)}</td>
                  <td className="n">{num(s.durationWeeks)}</td><td className="n">{pct(s.weight)}</td>
                  <td className="n">{num(first.revenue * s.weight / s.feeMid, 1)}</td>
                  <td className="n">{num(last.revenue * s.weight / s.feeMid, 1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Note><Tag kind="study">Study</Tag> service lines, scope and priority clients. <Tag kind="planning">Planning assumption</Tag> fees, durations and mix. The study&apos;s illustrative volumes ({inp.years.map((y) => `${y.year}: ${y.engagementsLow}–${y.engagementsHigh}`).join(" · ")}) imply average fees of about {sarK(first.revenue / ((inp.years[0].engagementsLow + inp.years[0].engagementsHigh) / 2))} in the launch year.</Note>
      </Card>
    </>
  );
}
