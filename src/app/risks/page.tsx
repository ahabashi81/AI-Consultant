import { loadRisks, loadKpis } from "@/lib/data";
import { gates } from "@/lib/content";
import { num } from "@/lib/format";
import { PageHeader, Card, Tag, Note } from "@/components/ui";

export const dynamic = "force-dynamic";

// Sequential purple ramp for risk score (1–25): magnitude, one hue.
const heatColor = (score: number) => (score >= 16 ? "#4B3D8F" : score >= 10 ? "#7D6FD0" : score >= 5 ? "#B7AEEA" : "#E6E2F8");
const level = (score: number) => (score >= 16 ? { t: "High", k: "bad" as const } : score >= 10 ? { t: "Medium", k: "neutral" as const } : { t: "Low", k: "good" as const });

export default async function Risks() {
  const [risks, kpis] = await Promise.all([loadRisks(), loadKpis()]);
  const numbered = risks.map((r, i) => ({ ...r, n: i + 1, score: r.likelihood * r.impact }));

  return (
    <>
      <PageHeader eyebrow="Risk & governance" title="Risk matrix, KPIs and decision gates" lead="Management reviews the unit every six months against the KPI targets below. Each gate is a go / adjust / stop decision for the next round of hiring and investment." />

      <div className="grid g2">
        <Card title="Risk heat map" subtitle="Likelihood × impact (1–5). Numbers refer to the register below.">
          <div className="heat">
            {[5, 4, 3, 2, 1].map((imp) => (
              <div key={imp} style={{ display: "contents" }}>
                <div className="axis">{imp === 5 ? "Impact 5" : imp}</div>
                {[1, 2, 3, 4, 5].map((lik) => (
                  <div key={lik} className="cell" style={{ background: heatColor(lik * imp) }} title={`Likelihood ${lik} × Impact ${imp}`}>
                    {numbered.filter((r) => r.likelihood === lik && r.impact === imp).map((r) => <span key={r.id} className="chip">{r.n}</span>)}
                  </div>
                ))}
              </div>
            ))}
            <div />
            {[1, 2, 3, 4, 5].map((l) => <div key={l} className="axis">{l === 1 ? "Likelihood 1" : l}</div>)}
          </div>
          <div className="legend-row">
            <span><i className="swatch" style={{ background: "#E6E2F8" }} />Score 1–4</span>
            <span><i className="swatch" style={{ background: "#B7AEEA" }} />5–9</span>
            <span><i className="swatch" style={{ background: "#7D6FD0" }} />10–15</span>
            <span><i className="swatch" style={{ background: "#4B3D8F" }} />16–25</span>
          </div>
        </Card>
        <Card title="Top risks">
          <ul className="clean" style={{ listStyle: "none", paddingLeft: 0 }}>
            {[...numbered].sort((a, b) => b.score - a.score).slice(0, 4).map((r) => (
              <li key={r.id}><b>{r.n}. {r.title}</b> <Tag kind={level(r.score).k}>{level(r.score).t} · {r.score}</Tag><br /><span style={{ fontSize: 14, color: "var(--muted)" }}>{r.mitigation}</span></li>
            ))}
          </ul>
        </Card>
      </div>

      <Card title="Risk register">
        <div className="table-wrap">
          <table>
            <thead><tr><th>#</th><th>Risk</th><th>Category</th><th className="n">Likelihood</th><th className="n">Impact</th><th className="n">Score</th><th>Mitigation</th><th>Owner</th></tr></thead>
            <tbody>
              {numbered.map((r) => (
                <tr key={r.id}><td>{r.n}</td><td><b>{r.title}</b></td><td>{r.category}</td><td className="n">{r.likelihood}</td><td className="n">{r.impact}</td><td className="n"><Tag kind={level(r.score).k}>{r.score}</Tag></td><td>{r.mitigation}</td><td>{r.owner}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div style={{ height: 18 }} />
      <Card title="KPIs and six-month decision gates" subtitle="Targets to pass at each gate. Missing two or more gate targets triggers a review of hiring and spend.">
        <div className="table-wrap">
          <table>
            <thead><tr><th>KPI</th><th>Unit</th>{gates.map((g) => <th key={g.key} className="n">{g.label}<br /><span style={{ textTransform: "none", fontWeight: 400 }}>{g.date}</span></th>)}<th>Note</th></tr></thead>
            <tbody>
              {kpis.map((k) => (
                <tr key={k.id}><td><b>{k.name}</b></td><td>{k.unit}</td>{gates.map((g) => <td key={g.key} className="n">{num(k[g.key], k[g.key] % 1 ? 1 : 0)}</td>)}<td>{k.note}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <Note><Tag kind="planning">Planning assumption</Tag> Gate targets are aligned with the base-scenario revenue plan and are editable in Settings.</Note>
      </Card>

      <div className="grid g4" style={{ marginTop: 18 }}>
        {[
          { g: "Gate 1 · Jun 2027", d: "Launch validated: offers packaged, first wins from existing customers, qualified pipeline in place." },
          { g: "Gate 2 · Dec 2027", d: "Year-1 revenue on track; approve first permanent hires for 2028 if utilization and backlog support it." },
          { g: "Gate 3 · Jun 2028", d: "References and repeat work established; confirm scale-up plan and BD capacity." },
          { g: "Gate 4 · Dec 2028", d: "Unit profitable on a run-rate basis; approve 2029–2030 growth investment or re-scope." },
        ].map((x) => <Card key={x.g} title={x.g}><p style={{ margin: 0, fontSize: 14 }}>{x.d}</p></Card>)}
      </div>
    </>
  );
}
