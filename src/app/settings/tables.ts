export type FieldType = "text" | "int" | "float" | "bool";
export interface Field { name: string; label: string; type: FieldType; wide?: boolean; step?: string }
export interface TableCfg { model: string; idField: string; title: string; help: string; fields: Field[]; canAdd: boolean; blank?: Record<string, unknown> }

export const tables = {
  s2Market: {
    model: "s2Market", idField: "id", title: "Market benchmarks (section 2)", canAdd: false,
    help: "Published market sizes in USD millions. Years between and after are estimated from these points and the CAGR. Tick \"Use for AI consulting market\" on the benchmarks to average: AI consulting market (TAM) = consulting share × average of the ticked markets.",
    fields: [
      { name: "scope", label: "Market", type: "text", wide: true },
      { name: "startYear", label: "Start year", type: "int" },
      { name: "startUsdM", label: "Start value ($M)", type: "float" },
      { name: "endYear", label: "End year", type: "int" },
      { name: "endUsdM", label: "End value ($M)", type: "float" },
      { name: "cagr", label: "CAGR %", type: "float" },
      { name: "url", label: "Source URL", type: "text" },
      { name: "inTam", label: "Use for AI consulting market", type: "bool" },
    ],
  },
  s2Package: {
    model: "s2Package", idField: "id", title: "AI consulting offerings (section 5)", canAdd: true,
    help: "Price range in SAR thousands. The average price drives the number of engagements and SOM 2030.",
    fields: [
      { name: "name", label: "Service", type: "text", wide: true },
      { name: "duration", label: "Duration", type: "text" },
      { name: "sarLowK", label: "Price low (SAR K)", type: "float" },
      { name: "sarHighK", label: "Price high (SAR K)", type: "float" },
      { name: "target", label: "Target", type: "text" },
    ],
    blank: { name: "New service", duration: "", sarLowK: 0, sarHighK: 0, target: "" },
  },
  s2Team: {
    model: "s2Team", idField: "id", title: "Team & operating costs (section 6)", canAdd: true,
    help: "Monthly cost in SAR. Type 'core' (paid 12 months) or 'ondemand' (paid for the share of time set in General inputs). Drives cost and profit in the Executive summary.",
    fields: [
      { name: "role", label: "Role", type: "text", wide: true },
      { name: "allocation", label: "Allocation", type: "text" },
      { name: "monthlySar", label: "Monthly cost (SAR)", type: "float" },
      { name: "kind", label: "Type (core / ondemand)", type: "text" },
    ],
    blank: { role: "New role", allocation: "", monthlySar: 0, kind: "core" },
  },
  s2Swot: {
    model: "s2Swot", idField: "id", title: "SWOT (section 7)", canAdd: true,
    help: "Quadrant: S, W, O or T. The chip is the short number shown on the left; URL is the source link (optional).",
    fields: [
      { name: "quadrant", label: "Quadrant", type: "text" },
      { name: "chip", label: "Chip", type: "text" },
      { name: "text", label: "Text", type: "text", wide: true },
      { name: "url", label: "Source URL", type: "text" },
    ],
    blank: { quadrant: "S", chip: "", text: "New point", url: "" },
  },
  offering: {
    model: "offering", idField: "id", title: "Consulting services (first page)", canAdd: true,
    help: "Summary is shown on the card; the detailed scope appears when hovering over a service.",
    fields: [
      { name: "name", label: "Service", type: "text", wide: true },
      { name: "summary", label: "Short description", type: "text", wide: true },
      { name: "scope", label: "Detailed scope (hint)", type: "text", wide: true },
      { name: "targetClients", label: "Target clients", type: "text", wide: true },
    ],
    blank: { name: "New service", summary: "", scope: "", targetClients: "" },
  },
  segment: {
    model: "segment", idField: "id", title: "Target segments (TAM)", canAdd: true,
    help: "TAM = Σ selected accounts × annual consulting spend per account.",
    fields: [
      { name: "name", label: "Segment", type: "text", wide: true },
      { name: "fullUniverse", label: "Full universe", type: "int" },
      { name: "selectedAccounts", label: "Selected for TAM", type: "int" },
      { name: "spendPerAccount", label: "Spend / account (SAR)", type: "float" },
      { name: "rationale", label: "Rationale", type: "text", wide: true },
    ],
    blank: { name: "New segment", fullUniverse: 0, selectedAccounts: 0, spendPerAccount: 0, rationale: "" },
  },
  sectorSpend: {
    model: "sectorSpend", idField: "id", title: "Market opportunity1: spend per account by sector", canAdd: true,
    help: "Sector names must match the sectors in \"Entities in Saudi Arabia\" categories. TAM = accounts allocated to the sector × spend per account.",
    fields: [
      { name: "sector", label: "Sector", type: "text", wide: true },
      { name: "spendPerAccount", label: "Spend / account (SAR)", type: "float" },
      { name: "rationale", label: "Rationale", type: "text", wide: true },
    ],
    blank: { sector: "New sector", spendPerAccount: 0, rationale: "" },
  },
  role: {
    model: "role", idField: "id", title: "Initial team", canAdd: true,
    help: "Monthly cost is the allocated monthly cost to the unit. Billable share = portion of the FTE that delivers client work (0–1).",
    fields: [
      { name: "name", label: "Role", type: "text", wide: true },
      { name: "staffing", label: "Staffing", type: "text" },
      { name: "fte", label: "FTE", type: "float", step: "0.05" },
      { name: "monthlyCost", label: "Monthly cost (SAR)", type: "float" },
      { name: "deliveryShare", label: "Billable share", type: "float", step: "0.05" },
      { name: "permanent", label: "Permanent", type: "bool" },
    ],
    blank: { name: "New role", staffing: "", fte: 1, monthlyCost: 0, deliveryShare: 0, permanent: false },
  },
  service: {
    model: "service", idField: "id", title: "Services & pricing", canAdd: true,
    help: "Fees per engagement in SAR. Mix % is the expected share of revenue (normalised automatically).",
    fields: [
      { name: "name", label: "Service", type: "text", wide: true },
      { name: "scope", label: "Scope", type: "text", wide: true },
      { name: "priorityClients", label: "Priority clients", type: "text" },
      { name: "feeLow", label: "Fee low (SAR)", type: "float" },
      { name: "feeHigh", label: "Fee high (SAR)", type: "float" },
      { name: "durationWeeks", label: "Weeks", type: "float" },
      { name: "mixPct", label: "Mix %", type: "float" },
    ],
    blank: { name: "New service", scope: "", priorityClients: "", feeLow: 0, feeHigh: 0, durationWeeks: 6, mixPct: 0 },
  },
  yearPlan: {
    model: "yearPlan", idField: "year", title: "Revenue targets by year", canAdd: false,
    help: "Base-case revenue targets from the study. Scenarios scale these by their revenue factor.",
    fields: [
      { name: "revenueTarget", label: "Revenue target (SAR)", type: "float" },
      { name: "engagementsLow", label: "Engagements (low)", type: "int" },
      { name: "engagementsHigh", label: "Engagements (high)", type: "int" },
      { name: "focus", label: "Strategic focus", type: "text", wide: true },
    ],
  },
  scenario: {
    model: "scenario", idField: "id", title: "Scenarios", canAdd: false,
    help: "Revenue factor multiplies the yearly targets; fee factor multiplies service fees. Utilization and win rate in %.",
    fields: [
      { name: "name", label: "Name", type: "text" },
      { name: "revenueFactor", label: "Revenue factor", type: "float", step: "0.05" },
      { name: "utilization", label: "Utilization %", type: "float" },
      { name: "winRate", label: "Win rate %", type: "float" },
      { name: "feeFactor", label: "Fee factor", type: "float", step: "0.05" },
      { name: "description", label: "Description", type: "text", wide: true },
    ],
  },
  risk: {
    model: "risk", idField: "id", title: "Risk register", canAdd: true,
    help: "Likelihood and impact on a 1–5 scale.",
    fields: [
      { name: "title", label: "Risk", type: "text", wide: true },
      { name: "category", label: "Category", type: "text" },
      { name: "likelihood", label: "Likelihood", type: "int" },
      { name: "impact", label: "Impact", type: "int" },
      { name: "mitigation", label: "Mitigation", type: "text", wide: true },
      { name: "owner", label: "Owner", type: "text" },
    ],
    blank: { title: "New risk", category: "", likelihood: 3, impact: 3, mitigation: "", owner: "" },
  },
  kpi: {
    model: "kpi", idField: "id", title: "KPIs & gate targets", canAdd: true,
    help: "Gate 1 Jun 2027 · Gate 2 Dec 2027 · Gate 3 Jun 2028 · Gate 4 Dec 2028.",
    fields: [
      { name: "name", label: "KPI", type: "text", wide: true },
      { name: "unit", label: "Unit", type: "text" },
      { name: "gate1", label: "Gate 1", type: "float" },
      { name: "gate2", label: "Gate 2", type: "float" },
      { name: "gate3", label: "Gate 3", type: "float" },
      { name: "gate4", label: "Gate 4", type: "float" },
      { name: "note", label: "Note", type: "text" },
    ],
    blank: { name: "New KPI", unit: "", gate1: 0, gate2: 0, gate3: 0, gate4: 0, note: "" },
  },
  competitor: {
    model: "competitor", idField: "id", title: "Competitors", canAdd: true,
    help: "Scores 1–5. Tick 'Nabeh' for Nabeh's own row (highlighted on charts).",
    fields: [
      { name: "name", label: "Name", type: "text", wide: true },
      { name: "type", label: "Type", type: "text" },
      { name: "strengths", label: "Strengths", type: "text", wide: true },
      { name: "weaknesses", label: "Weaknesses", type: "text", wide: true },
      { name: "priceLevel", label: "Price", type: "int" },
      { name: "aiDelivery", label: "AI delivery", type: "int" },
      { name: "localPresence", label: "Local", type: "int" },
      { name: "isNabeh", label: "Nabeh", type: "bool" },
    ],
    blank: { name: "New competitor", type: "", strengths: "", weaknesses: "", priceLevel: 3, aiDelivery: 3, localPresence: 3, isNabeh: false },
  },
  entityStat: {
    model: "entityStat", idField: "id", title: "Saudi entities by category (home page)", canAdd: true,
    help: "Number of entities per category (min and max). The average and totals are calculated automatically.",
    fields: [
      { name: "sector", label: "Sector", type: "text" },
      { name: "subcategory", label: "Category", type: "text", wide: true },
      { name: "minCount", label: "Min", type: "float" },
      { name: "maxCount", label: "Max", type: "float" },
      { name: "source", label: "Source", type: "text" },
      { name: "url", label: "Source URL", type: "text" },
      { name: "included", label: "Show on site", type: "bool" },
    ],
    blank: { sector: "", subcategory: "New category", minCount: 0, maxCount: 0, source: "", url: "", included: true },
  },
  samCore: {
    model: "samCore", idField: "id", title: "High-purchasing-power core (SAM) by sector", canAdd: true,
    help: "Core target entities with high purchasing power, min and max per sector.",
    fields: [
      { name: "sector", label: "Sector", type: "text", wide: true },
      { name: "minCount", label: "Min", type: "float" },
      { name: "maxCount", label: "Max", type: "float" },
      { name: "sources", label: "Sources", type: "text", wide: true },
    ],
    blank: { sector: "New sector", minCount: 0, maxCount: 0, sources: "" },
  },
  entity: {
    model: "entity", idField: "id", title: "Saudi entities directory", canAdd: true,
    help: "The named target entities shown on the 'Entities in Saudi Arabia' page. Sector counts in section 4 of the study are counted from this list (sector starts with 1 Government, 2 Semi-government, 3 Banking, 4 Telecom/IT, 5 Private).",
    fields: [
      { name: "sector", label: "Sector", type: "text" },
      { name: "name", label: "Entity", type: "text", wide: true },
      { name: "classification", label: "Classification", type: "text" },
      { name: "domain", label: "Domain", type: "text" },
      { name: "useCases", label: "Use cases", type: "text", wide: true },
      { name: "priority", label: "Priority", type: "text" },
      { name: "website", label: "Website", type: "text" },
      { name: "source", label: "Source", type: "text" },
      { name: "sourceUrl", label: "Source URL", type: "text" },
      { name: "included", label: "Show on site", type: "bool" },
    ],
    blank: { sector: "", name: "New entity", classification: "", domain: "", useCases: "", priority: "", website: "", source: "", sourceUrl: "", included: true },
  },
} satisfies Record<string, TableCfg>;

export type TableKey = keyof typeof tables;
/** Tables shown in Settings (the site now has only the study and entities pages). */
export const VISIBLE_TABLES: TableKey[] = ["s2Market", "s2Package", "s2Team", "s2Swot", "entity"];
export const VISIBLE_GROUPS = ["AI Consultation Market Study"];
