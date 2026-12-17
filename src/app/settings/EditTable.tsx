import { Card } from "@/components/ui";
import { saveTable, addRow } from "./actions";
import { tables, type TableKey, type TableCfg } from "./tables";

export default function EditTable({ k, rows }: { k: TableKey; rows: Record<string, unknown>[] }) {
  const cfg: TableCfg = tables[k];
  return (
    <section id={k} style={{ scrollMarginTop: 20 }}>
      <Card title={cfg.title} subtitle={cfg.help}>
        <form action={saveTable.bind(null, k)}>
          <div className="table-wrap">
            <table className="edit-table">
              <thead><tr>{k === "yearPlan" && <th>Year</th>}{cfg.fields.map((f) => <th key={f.name}>{f.label}</th>)}{cfg.canAdd && <th>Delete</th>}</tr></thead>
              <tbody>
                {rows.map((r) => {
                  const id = String(r[cfg.idField]);
                  return (
                    <tr key={id}>
                      {k === "yearPlan" && <td><b>{id}</b></td>}
                      {cfg.fields.map((f) => (
                        <td key={f.name}>
                          {f.type === "bool" ? (
                            <input type="checkbox" name={`${id}:${f.name}`} defaultChecked={Boolean(r[f.name])} aria-label={f.label} />
                          ) : f.type === "text" ? (
                            f.wide ? <textarea name={`${id}:${f.name}`} defaultValue={String(r[f.name] ?? "")} className="w-wide" rows={2} aria-label={f.label} />
                              : <input type="text" name={`${id}:${f.name}`} defaultValue={String(r[f.name] ?? "")} aria-label={f.label} />
                          ) : (
                            <input type="number" step={f.step ?? (f.type === "int" ? "1" : "any")} name={`${id}:${f.name}`} defaultValue={Number(r[f.name])} aria-label={f.label} required />
                          )}
                        </td>
                      ))}
                      {cfg.canAdd && <td><input type="checkbox" name={`${id}:_delete`} aria-label="Delete row" /></td>}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="form-actions">
            <button className="btn" type="submit">Save {cfg.title.toLowerCase()}</button>
            {cfg.canAdd && <button className="btn secondary" formAction={addRow.bind(null, k)} formNoValidate>+ Add row</button>}
          </div>
        </form>
      </Card>
    </section>
  );
}
