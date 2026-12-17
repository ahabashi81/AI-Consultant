import { all, type Table } from "@/lib/db";
import { loadSettings } from "@/lib/data";
import { isAuthed } from "@/lib/auth";
import { PageHeader, Card, Tag } from "@/components/ui";
import { login, logout, saveSettings, resetAll } from "./actions";
import EditTable from "./EditTable";
import { tables, VISIBLE_TABLES, VISIBLE_GROUPS, type TableKey } from "./tables";

export const dynamic = "force-dynamic";

// General inputs, in the order they are used on the study page.
const LAYOUT: { title: string; keys: string[]; years?: boolean }[] = [
  { title: "TAM: AI consulting market (software consulting × AI share)", keys: ["s2AiShareSw", "s2TamGrowth"] },
  { title: "SAM: demand from target entities (2027)", keys: ["s2SamEntities", "s2BuyRate2027", "s2EngPerBuyer2027", "s2MarketPrice2027"] },
  { title: "SAM: demand from target entities (2030)", keys: ["s2BuyRate2030", "s2EngPerBuyer2030", "s2MarketPrice2030"] },
  { title: "SOM: engagements Nabeh wins", keys: ["s2OurPriceK", "s2Som27Deals", "s2Som30Deals"] },
  { title: "Clients and team", keys: ["s2ExistingClients", "s2OnDemandUtil"] },
];

async function rowsFor(key: TableKey) {
  return all(tables[key].model as Table);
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
