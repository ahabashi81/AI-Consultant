import { loadSettings } from "@/lib/data";
import { sources, studyAssumptions } from "@/lib/content";
import { num } from "@/lib/format";
import { PageHeader, Card, Tag } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function Sources() {
  const settings = loadSettings();
  const fmt = (v: number, unit: string) => (unit === "SAR" ? `SAR ${num(v)}` : unit === "%" ? `${num(v, v % 1 ? 1 : 0)}%` : `${num(v, v % 1 ? 2 : 0)} ${unit}`);
  return (
    <>
      <PageHeader eyebrow="Assumptions & sources" title="What the numbers rest on" lead="Every figure is labelled as either a study input (from the approved feasibility document) or a planning assumption added to complete the business case. Both can be changed in Settings." />

      <div className="grid g2">
        <Card title="Model inputs">
          <div className="table-wrap">
            <table>
              <thead><tr><th>Input</th><th className="n">Value</th><th>Origin</th></tr></thead>
              <tbody>
                {settings.map((s) => (
                  <tr key={s.key}><td>{s.label}<br /><span className="note" style={{ margin: 0 }}>{s.group}</span></td><td className="n">{fmt(s.value, s.unit)}</td><td><Tag kind={s.note === "study" ? "study" : "planning"}>{s.note === "study" ? "Study" : "Planning"}</Tag></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
        <div className="stack">
          <Card title="Study assumptions and caveats">
            <ul className="clean">{studyAssumptions.map((a) => <li key={a}>{a}</li>)}</ul>
          </Card>
          <Card title="Sources">
            <ul className="clean">
              {sources.map((s) => (
                <li key={s.id}><a href={s.url} target="_blank" rel="noreferrer">{s.title}</a><br /><span className="note" style={{ margin: 0 }}>{s.publisher}{s.date ? ` · ${s.date}` : ""}</span></li>
              ))}
            </ul>
            <p className="note">Published market reports give context for the broader AI and consulting opportunity but do not measure Saudi AI consulting spend directly. The account-based TAM / SAM / SOM figures are therefore planning estimates. External market facts were researched in December 2026.</p>
          </Card>
        </div>
      </div>
    </>
  );
}
