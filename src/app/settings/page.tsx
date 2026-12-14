import { all, type Table } from "@/lib/db";
import { loadSettings } from "@/lib/data";
import { isAuthed } from "@/lib/auth";
import { PageHeader, Card, Tag } from "@/components/ui";
import { login, logout, saveSettings, saveTable, addRow, resetAll } from "./actions";
import { tables, VISIBLE_TABLES, VISIBLE_GROUPS, type TableKey, type TableCfg } from "./tables";

export const dynamic = "force-dynamic";

// General inputs, in the order they are used on the study page.
const LAYOUT: { title: string; keys: string[]; years?: boolean }[] = [
  { title: "TAM: Saudi consulting market", keys: ["s2ConsMarket2024", "s2ConsGrowth2025", "s2ConsGrowth2026", "s2ConsGrowthLater"] },
  { title: "TAM: AI share of consulting, by year (%)", keys: ["s2Share2027", "s2Share2028", "s2Share2029", "s2Share2030"], years: true },
  { title: "SAM: demand from target entities (2027)", keys: ["s2SamEntities", "s2BuyRate2027", "s2EngPerBuyer2027", "s2MarketPrice2027"] },
  { title: "SAM: demand from target entities (2030)", keys: ["s2BuyRate2030", "s2EngPerBuyer2030", "s2MarketPrice2030"] },
  { title: "SOM: engagements Nabeh wins", keys: ["s2Som27Deals", "s2Som30Deals"] },
  { title: "Clients and team", keys: ["s2ExistingClients", "s2OnDemandUtil"] },
];

async function rowsFor(key: TableKey) {
  return all(tables[key].model as Table);
}

function EditTable({ k, rows }: { k: TableKey; rows: Record<string, unknown>[] }) {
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

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  const sp = await searchParams;
  if (!(await isAuthed())) {
    return (
      <>
        <PageHeader eyebrow="Settings" title="Model inputs" lead="Enter the settings password to edit the numbers behind the study." />
        <Card title="Sign in" className="no-print">
          <form action={login} style={{ maxWidth: 360 }}>
            <div className="field"><label htmlFor="pw">Password</label><input id="pw" type="password" name="password" autoFocus required /></div>
            {sp.error && <p className="note" style={{ color: "var(--bad)" }}>Incorrect password.</p>}
            <div className="form-actions"><button className="btn" type="submit">Unlock settings</button></div>
          </form>
          <p className="note">The password is set by SETTINGS_PASSWORD in the .env file (default: nabeh2027).</p>
        </Card>
      </>
    );
  }

  const settings = loadSettings().filter((s) => VISIBLE_GROUPS.includes(s.group));
  const keys = VISIBLE_TABLES;
  const allRows = await Promise.all(keys.map(rowsFor));

  return (
    <>
      <PageHeader eyebrow="Settings" title="Model inputs" lead="Inputs behind the AI Consultation Market Study. Change any number and save: TAM, SAM, SOM, cost, profit, the SWOT and every chart recalculate automatically.">
        <form action={logout} className="no-print"><button className="btn secondary">Sign out</button></form>
      </PageHeader>

      {sp.saved && <div className="flash">Saved. The study now uses the updated values.</div>}

      <nav className="settings-nav no-print">
        <a href="#general">General inputs</a>
        {keys.map((k) => <a key={k} href={`#${k}`}>{tables[k].title}</a>)}
      </nav>

      <section id="general" style={{ scrollMarginTop: 20 }}>
        <Card title="General inputs" subtitle={<><Tag kind="study">Study</Tag> values come from the feasibility document; <Tag kind="planning">Planning</Tag> values are assumptions added to complete the business case.</>}>
          <form action={saveSettings}>
            {LAYOUT.map((sec) => {
              const rows = sec.keys.map((k) => settings.find((x) => x.key === k)).filter((x): x is NonNullable<typeof x> => !!x);
              if (!rows.length) return null;
              return (
                <div key={sec.title} style={{ marginBottom: 20 }}>
                  <h3 style={{ margin: "6px 0 10px", fontSize: 15, color: "var(--ink)" }}>{sec.title}</h3>
                  <div className={sec.years ? "form-grid form-grid-years" : "form-grid"}>
                    {rows.map((s) => (
                      <div className="field" key={s.key}>
                        <label htmlFor={s.key}>{sec.years ? s.key.slice(-4) : s.label} {!sec.years && <Tag kind={s.note === "study" ? "study" : "planning"}>{s.note === "study" ? "Study" : "Planning"}</Tag>}</label>
                        <input id={s.key} type="number" step="any" name={`setting:${s.key}`} defaultValue={s.value} required />
                        <span className="hint">{s.unit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
            <div className="form-actions"><button className="btn" type="submit">Save general inputs</button></div>
          </form>
        </Card>
      </section>

      {keys.map((k, i) => <div key={k} style={{ marginTop: 18 }}><EditTable k={k} rows={allRows[i]} /></div>)}

      <div style={{ marginTop: 18 }}>
        <Card title="Reset">
          <form action={resetAll}>
            <p style={{ marginTop: 0 }}>Restore every input to the original study values and default planning assumptions. This overwrites all edits.</p>
            <button className="btn danger" type="submit">Reset all data to study defaults</button>
          </form>
        </Card>
      </div>
    </>
  );
}
