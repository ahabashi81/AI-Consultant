// Data for /ai-market-study2 "AI Consultation market study2", rebuilt from scratch on 7 Dec 2026.
// Figures are taken from each publisher's public report page (checked 7 Dec 2026). USD is the published unit;
// SAR is derived at the fixed rate below.
export const SAR_PER_USD = 3.75;

export type Point = { year: number; usdM: number; published: boolean };

export type BenchmarkSource = {
  id: string;
  publisher: string;
  report: string;
  scope: string;
  scopeNote: string;
  color: string;
  points: Point[]; // published points only, USD millions
  cagr: number; // % as published
  cagrPeriod: string;
  published: string;
  url: string;
  site: string;
  kind: "market" | "niche";
  inTam?: boolean; // used to calculate the AI consulting market (Settings)
};

export const benchmarkSources: BenchmarkSource[] = [
  {
    id: "imarc", publisher: "IMARC Group", report: "Saudi Arabia Artificial Intelligence Market (2026–2034)",
    scope: "Core AI software & services", scopeNote: "Narrowest definition of the AI market",
    color: "#3A93D9",
    points: [{ year: 2025, usdM: 1242.5, published: true }, { year: 2026, usdM: 1429.0, published: true }, { year: 2034, usdM: 4374.5, published: true }],
    cagr: 15.01, cagrPeriod: "2026–2034", published: "Updated Nov 2026",
    url: "https://www.imarcgroup.com/saudi-arabia-artificial-intelligence-market", site: "imarcgroup.com", kind: "market",
  },
  {
    id: "mnm", publisher: "MarketsandMarkets", report: "Saudi Arabia AI Market (2026–2031), TC 7894 SAU",
    scope: "Enterprise AI (hardware, software, services)", scopeNote: "Mid-range definition",
    color: "#5B4BC4",
    points: [{ year: 2026, usdM: 3573.5, published: true }, { year: 2031, usdM: 21394.5, published: true }],
    cagr: 29.1, cagrPeriod: "2026–2031", published: "Jul 2026",
    url: "https://www.marketsandmarkets.com/Market-Reports/geography/artificial-intelligence-market/SAUDI-ARABIA", site: "marketsandmarkets.com", kind: "market",
  },
  {
    id: "gov", publisher: "MarketsandMarkets", report: "Saudi Arabia AI Governance Market (2024–2029), TC 7355 SAU",
    scope: "AI governance", scopeNote: "Tools and services to govern AI: closest to our advisory offer",
    color: "#2E9E6F",
    points: [{ year: 2024, usdM: 9.84, published: true }, { year: 2029, usdM: 67.71, published: true }],
    cagr: 47.1, cagrPeriod: "2024–2029", published: "Aug 2026",
    url: "https://www.marketsandmarkets.com/Market-Reports/geography/ai-governance-market/saudi-arabia", site: "marketsandmarkets.com", kind: "niche",
  },
  {
    id: "idc", publisher: "IDC", report: "Saudi Arabia Leads IT Services Growth in the Middle East and Africa (Nov 2023)",
    scope: "IT services (all)", scopeNote: "Whole IT services market; consulting and AI are not split out",
    color: "#0E7C86",
    points: [{ year: 2022, usdM: 4159.6, published: false }, { year: 2027, usdM: 6400, published: true }],
    cagr: 9.0, cagrPeriod: "2022–2027", published: "Nov 2023",
    url: "https://www.idc.com/resource-center/press-releases/saudi-arabia-leads-it-services-growth-in-the-middle-east-and-africa/", site: "idc.com", kind: "niche",
  },
  {
    id: "credence", publisher: "Credence Research", report: "Saudi Arabia Software Consulting Market (2025–2035)",
    scope: "Software consulting", scopeNote: "Includes AI & data consulting, the fastest-growing service (13.75% CAGR)",
    color: "#C2410C",
    points: [{ year: 2025, usdM: 2440, published: true }, { year: 2026, usdM: 2750, published: true }, { year: 2035, usdM: 7590, published: true }],
    cagr: 11.95, cagrPeriod: "2026–2035", published: "2026",
    url: "https://www.credenceresearch.com/report/saudi-arabia-software-consulting-market", site: "credenceresearch.com", kind: "market",
  },
];

/** Year-by-year path between published points (geometric interpolation). Points between published years are estimates. */
export function trajectory(src: BenchmarkSource, from: number, to: number) {
  const pts = [...src.points].sort((a, b) => a.year - b.year);
  const out: { year: number; usdM: number; published: boolean }[] = [];
  for (let y = from; y <= to; y++) {
    const exact = pts.find((p) => p.year === y);
    if (exact) { out.push({ year: y, usdM: exact.usdM, published: true }); continue; }
    const prev = [...pts].reverse().find((p) => p.year < y);
    const next = pts.find((p) => p.year > y);
    if (!prev || !next) continue;
    const r = Math.pow(next.usdM / prev.usdM, 1 / (next.year - prev.year));
    out.push({ year: y, usdM: prev.usdM * Math.pow(r, y - prev.year), published: false });
  }
  return out;
}

/** Like trajectory, but years after the last published value are extended at the stated CAGR (estimates). */
export function trajectoryTo(src: BenchmarkSource, from: number, to: number) {
  const first = Math.min(from, ...src.points.map((p) => p.year));
  const out = trajectory(src, first, to);
  let last = out[out.length - 1];
  for (let y = last.year + 1; y <= to; y++) {
    last = { year: y, usdM: last.usdM * (1 + src.cagr / 100), published: false };
    out.push(last);
  }
  return out.filter((p) => p.year >= from);
}

/** Growth rate implied by two published points, in %. */
export function impliedCagr(src: BenchmarkSource) {
  const pts = [...src.points].sort((a, b) => a.year - b.year);
  const start = parseInt(src.cagrPeriod, 10);
  const a = pts.find((p) => p.year === start) ?? pts[0];
  const b = pts[pts.length - 1];
  return (Math.pow(b.usdM / a.usdM, 1 / (b.year - a.year)) - 1) * 100;
}

/** SAR text from USD millions, e.g. "SAR 13.40B" or "SAR 36.9M". */
export const sarFromUsdM = (usdM: number) => {
  const v = usdM * SAR_PER_USD;
  return v >= 1000 ? `SAR ${(v / 1000).toFixed(2)}B` : `SAR ${v.toFixed(1)}M`;
};
export const usdText = (usdM: number) => (usdM >= 1000 ? `$${(usdM / 1000).toFixed(2)}B` : `$${usdM.toFixed(2)}M`);
/** SAR equivalent of a USD-millions value, short form (e.g. SAR 16.40B, SAR 36.90M). */
export const sarText = (usdM: number) => { const m = usdM * SAR_PER_USD; return m >= 1000 ? `SAR ${(m / 1000).toFixed(2)}B` : `SAR ${m.toFixed(2)}M`; };

// Section 2: market sizing for the AI consulting unit (Anas's figures, 9 Dec 2026). SAR primary, USD as given.
// 2027 = 2026 published value ($3.57B) grown one year at the published 29.1% CAGR.
export const sizingBase = { sarB: 17.28, usdB: 4.61, label: "Saudi enterprise AI market, 2027 (2026 value of $3.57B grown at 29.1%)", sourceId: "mnm" };

export type SizingTier = { tier: "TAM" | "SAM" | "SOM"; name: string; sar: string; usd: string; definition: string; basis: string; color: string };
export const sizingTiers: SizingTier[] = [
  { tier: "TAM", name: "Total AI consulting market in Saudi Arabia, 2027", sar: "SAR 1.73B – 2.59B", usd: "$461M – $691M", definition: "All spending on AI consulting across the Kingdom.", basis: "10%–15% of the SAR 17.28B enterprise AI market", color: "#382E68" },
  { tier: "SAM", name: "Serviceable market: our target segment", sar: "SAR 339M – 533M", usd: "$90M – $142M", definition: "Half of the large government, semi-government, banking, telecom and private entities: those Nabeh can realistically reach.", basis: "~353 entities: half of the 705", color: "#5B4BC4" },
  { tier: "SOM", name: "Realistic first-year target (2027)", sar: "SAR 5.63M – 11.25M", usd: "$1.5M – $3.0M", definition: "What Nabeh can win in the first 12 months.", basis: "8 to 15 consulting contracts", color: "#8A72FB" },
];

// Target entities by sector (counts from the earlier study; 705 in total, confirmed by Anas 9 Dec 2026).
// Counts from the named list (Saudi_Target_Entities_List_toward_705.xlsx, 13 Dec 2026); key = sector in src/lib/target-entities.ts.
export const targetEntities = [
  { key: "Large private enterprises", name: "Large private enterprises", detail: "TASI-listed companies & Forbes top family groups", count: 206, source: "Tadawul / Argaam / Forbes ME" },
  { key: "Government", name: "Government", detail: "Ministries, authorities, national centers & funds", count: 133, source: "Saudipedia / Eye of Riyadh" },
  { key: "Banking & financial", name: "Banking & financial", detail: "Banks, foreign branches, insurers & finance companies", count: 71, source: "SAMA list / Tadawul" },
  { key: "Semi-government", name: "Semi-government", detail: "PIF portfolio & giga-projects", count: 64, source: "PIF portfolio lists" },
  { key: "Telecom & major cloud/IT", name: "Telecom & major cloud/IT", detail: "Operators, infrastructure & listed IT", count: 14, source: "Tadawul / Nabeh list" },
];

// Section 3: service offerings & pricing (Anas's packages, 9 Dec 2026). Prices are indicative estimates, not published tariffs.
export type RefLink = { label: string; url: string };
export const refs = {
  sdaiaStateOfAi: { label: "SDAIA, State of AI in Saudi Arabia report (Asharq Al-Awsat coverage)", url: "https://english.aawsat.com/technology/5059010-sdaia-president-unveils-state-ai-saudi-arabia-report" },
  mnmAi: { label: "MarketsandMarkets, Saudi Arabia AI market 2026–2031 (29.1% CAGR)", url: "https://www.marketsandmarkets.com/Market-Reports/geography/artificial-intelligence-market/SAUDI-ARABIA" },
  mnmGov: { label: "MarketsandMarkets, Saudi Arabia AI governance market (47.1% CAGR)", url: "https://www.marketsandmarkets.com/Market-Reports/geography/ai-governance-market/saudi-arabia" },
  ncaAicc: { label: "NCA, AI Cybersecurity Controls (AICC)", url: "https://cdn.nca.gov.sa/api/files/public/upload/9ae38ab1-64b4-498e-ab30-f054d3a88adb_AI_Cybersecurity_Controls_EN.pdf" },
} satisfies Record<string, RefLink>;

export type Package = {
  name: string; short: string; duration: string; sarLowK: number; sarHighK: number; sar: string; usd: string;
  summary: string; target: string; color: string;
};
// Section 3 content from Anas's pricing page (10 Dec 2026). Indicative project fee ranges, not quotations.
export const packages: Package[] = [
  { name: "NAII Assessment & Enablement", short: "NAII Assessment & Enablement", duration: "6–10 weeks", sarLowK: 100, sarHighK: 250,
    sar: "SAR 100K – 250K", usd: "≈ $27K – $67K",
    summary: "NAII baseline, gap assessment, prioritized improvement plan, evidence and action tracking, and support to activate key requirements.",
    target: "Government sector", color: "#5B4BC4" },
  { name: "AI Maturity & Readiness Assessment", short: "AI Maturity & Readiness", duration: "3–6 weeks", sarLowK: 80, sarHighK: 150,
    sar: "SAR 80K – 150K", usd: "≈ $21K – $40K",
    summary: "Review of strategy, people, processes, data, technology and governance; maturity baseline, prioritized use cases and readiness gaps.",
    target: "Government and private sector", color: "#3A93D9" },
  { name: "AI Strategy & Use-Case Roadmap", short: "AI Strategy & Roadmap", duration: "4–8 weeks", sarLowK: 120, sarHighK: 280,
    sar: "SAR 120K – 280K", usd: "≈ $32K – $75K",
    summary: "Prioritized use cases, business cases, target architecture, phased roadmap, investment estimates, KPIs and delivery governance.",
    target: "Government and private sector", color: "#E07B39" },
  { name: "AI Risk Framework Enablement", short: "AI Risk Framework Enablement", duration: "6–12 weeks", sarLowK: 150, sarHighK: 350,
    sar: "SAR 150K – 350K", usd: "≈ $40K – $93K",
    summary: "AI risk and governance baseline, policies and controls, risk classification, roles, assessment templates and implementation plan.",
    target: "Government and private sector", color: "#2E9E6F" },
];
export const PRICE_SCALE_K = 400;

export const pricingBenchmarks = [
  { benchmark: "NLAI — AI Readiness Assessment", price: "From SAR 24,500", informs: "Published entry price; more extensive enterprise assessment is priced above a compact baseline." },
  { benchmark: "NLAI — AI Strategy & Transformation Roadmap", price: "From SAR 49,500", informs: "Entry point for a scoped roadmap; our proposed range adds broader workshops, business cases and executive deliverables." },
  { benchmark: "Shayntech — Readiness / Feasibility / Strategy", price: "$20K–60K / $30K–80K / $50K–150K", informs: "Saudi-focused article benchmarks; equivalent at 3.75 SAR/USD: SAR 75K–225K / 112.5K–300K / 187.5K–562.5K." },
  { benchmark: "ZTABS — Riyadh assessment to strategy and deployment", price: "SAR 80K–350K+; combined engagement SAR 200K–400K", informs: "Local benchmark for focused assessment through enterprise strategy with initial production validation." },
  { benchmark: "Master of Code — Readiness / AI Strategy", price: "$7K–35K / $15K–75K", informs: "Global market ranges: approximately SAR 26K–131K / SAR 56K–281K, supporting assessment and roadmap bands." },
  { benchmark: "Governance / risk framework", price: "No directly comparable fixed public price found", informs: "Our SAR 150K–350K is a scope-based estimate inferred from assessment + strategy benchmarks and the additional governance/control design work." },
];

export const pricingSources: { label: string; note: string; url: string }[] = [
  { label: "Shayntech · AI Consulting Costs in Saudi Arabia (2026)", note: "Saudi service price bands, typical project duration and cost drivers.", url: "https://shayntech.com/blog/ai-consulting-cost-saudi-arabia-2026" },
  { label: "ZTABS · AI Consulting & Strategy in Riyadh", note: "Local Riyadh assessment-to-deployment price benchmarks.", url: "https://ztabs.co/services/ai-consulting-in-riyadh" },
  { label: "ZTABS · AI Consulting Services", note: "Assessment, use-case discovery, roadmap and governance scope.", url: "https://ztabs.co/services/ai-consulting" },
  { label: "NLAI · Pricing & Engagement Models", note: "Published SAR starting prices for readiness, strategy, pilot and managed partnership.", url: "https://nlaids.nl/en/pricing" },
  { label: "DIVAI · AI Services", note: "Service model examples for strategy sessions and digital employee/automation work.", url: "https://divai.ai/services/" },
  { label: "Open for AI · Agentic AI Consulting Pricing", note: "Pricing context for agentic AI advisory and delivery engagements.", url: "https://openforai.com/insights/agentic-ai-consulting-pricing" },
  { label: "Master of Code Global · AI Consulting Cost (2026)", note: "Readiness, strategy and PoC price ranges, duration and typical deliverables.", url: "https://masterofcode.com/blog/ai-consulting-cost/amp" },
  { label: "Zignuts · AI Consulting Services Cost", note: "Global benchmarks by engagement type and complexity.", url: "https://zignuts.com/blog/ai-consulting-services-cost" },
];

// Section 4: team & initial operating costs (Anas's figures, 10 Dec 2026). Monthly cost in SAR.
export type TeamRole = { role: string; allocation: string; monthlySar: number; kind: "core" | "ondemand" };
export const team: TeamRole[] = [
  { role: "AI Consulting Lead", allocation: "Full time", monthlySar: 40000, kind: "core" },
  { role: "Project Manager", allocation: "25%", monthlySar: 7000, kind: "core" },
  { role: "Business Analyst", allocation: "25%", monthlySar: 7000, kind: "core" },
  { role: "AI / Enterprise Solution Architect", allocation: "On-demand", monthlySar: 35000, kind: "ondemand" },
  { role: "AI Risk, Governance & Compliance Specialist", allocation: "On-demand", monthlySar: 35000, kind: "ondemand" },
  { role: "AI Data & Readiness Specialist", allocation: "On-demand", monthlySar: 35000, kind: "ondemand" },
];
export const ON_DEMAND_UTILIZATION = 0.25; // on-demand experts used 25% of the time (Anas, 10 Dec 2026)
/** Annual cost of a role: core roles 12 months; on-demand roles 12 months × utilization. */
export const annualCost = (t: TeamRole, util: number = ON_DEMAND_UTILIZATION) => t.monthlySar * 12 * (t.kind === "ondemand" ? util : 1);
export const sarK = (sar: number) => (sar >= 1_000_000 ? `SAR ${(sar / 1_000_000).toFixed(2)}M` : `SAR ${(sar / 1000).toLocaleString("en-US", { maximumFractionDigits: 1 })}K`);
export const usdK = (sar: number) => { const u = sar / SAR_PER_USD; return u >= 1_000_000 ? `$${(u / 1_000_000).toFixed(2)}M` : `$${(u / 1000).toLocaleString("en-US", { maximumFractionDigits: 1 })}K`; };

/** Suggested share of the Saudi AI market that is AI consulting & advisory spend (our assumption, %). */
export const CONSULTING_SHARE = 7;

/** Suggested AI consulting market per year: CONSULTING_SHARE % of the average of the Core AI and Enterprise AI market sizes. */
export function consultingSuggested(from: number, to: number, sources: BenchmarkSource[] = benchmarkSources, share: number | ((year: number) => number) = CONSULTING_SHARE) {
  const shareOf = (y: number) => (typeof share === "function" ? share(y) : share);
  const chosen = sources.filter((s) => s.inTam ?? true);
  const used = chosen.length ? chosen : sources.filter((s) => s.id === "imarc" || s.id === "mnm");
  const paths = used.map((s) => trajectoryTo(s, from, to));
  return paths[0].map((c, i) => {
    const marketUsdM = paths.reduce((a, p) => a + p[i].usdM, 0) / paths.length;
    return { year: c.year, marketUsdM, share: shareOf(c.year), usdM: (marketUsdM * shareOf(c.year)) / 100 };
  });
}

// SWOT (Dec 13, 2026). Internal points come from this study; threats are external, each with a source.
export type SwotItem = { chip: string; text: string; url?: string };
export const swot: { key: "S" | "W" | "O" | "T"; title: string; items: SwotItem[] }[] = [
  { key: "S", title: "Strengths", items: [
    { chip: "210", text: "existing Nabeh clients to sell AI consulting into" },
    { chip: "4 services", text: "focused offerings aligned with SDAIA's NAII, readiness, strategy and AI risk" },
    { chip: "SAR 80–350K", text: "prices within the Saudi local benchmarks (NLAI, ZTABS, Shayntech)" },
    { chip: "SAR 0.96M", text: "lean yearly cost base, about 72% margin in 2027" },
  ] },
  { key: "W", title: "Weaknesses", items: [
    { chip: "1 FTE", text: "only one full-time lead; PM and BA at 25%" },
    { chip: "3 × 25%", text: "key expertise (architecture, risk, data) is on-demand, not in-house" },
    { chip: "0.7%", text: "SOM share of SAM in 2027: a new name in AI consulting" },
    { chip: "488 / 705", text: "target entities named so far" },
  ] },
  { key: "O", title: "Opportunities", items: [
    { chip: "4.4 → 4.9B", text: "AI consulting market in SAR, 2027 to 2030" },
    { chip: "29.1%", text: "yearly growth of Saudi enterprise AI (MarketsandMarkets)", url: "https://www.marketsandmarkets.com/Market-Reports/geography/artificial-intelligence-market/SAUDI-ARABIA" },
    { chip: "47.1%", text: "yearly growth of AI governance, our risk framework service", url: "https://www.marketsandmarkets.com/Market-Reports/geography/ai-governance-market/saudi-arabia" },
    { chip: "197", text: "government and semi-government entities in the target list" },
  ] },
  { key: "T", title: "Threats", items: [
    { chip: "May 2026", text: "government froze and delayed consulting spend and payments (fiscal tightening)", url: "https://www.consultancy-me.com/news/13502/saudi-government-freezes-and-delays-consulting-spend-amid-war-driven-fiscal-tightening" },
    { chip: "Big firms", text: "McKinsey, Accenture and EY partnered with HUMAIN on AI transformation; BCG expanded Riyadh", url: "https://www.mckinsey.com/middle-east/media-center/mckinsey-and-humain-to-collaborate-on-delivering-ai-transformations-in-saudi-arabia" },
    { chip: "40%", text: "Saudization quota on consulting jobs raises hiring cost and limits expat experts", url: "https://www.pwc.com/m1/en/media-centre/articles/saudi-arabia-localization-plan-is-reshaping-consultancy-sector.html" },
    { chip: "AI talent", text: "scarce Saudi and AI talent is pushing salaries up", url: "https://enterpriseam.com/ksa/2026/11/08/saudi-arabias-tech-hiring-has-cooled-into-execution-mode-with-scarce-saudi-and-ai-talent-setting-the-price/" },
  ] },
];
export const swotThreatSources: RefLink[] = [
  { label: "Consultancy-me · Saudi government freezes and delays consulting spend (May 2026)", url: "https://www.consultancy-me.com/news/13502/saudi-government-freezes-and-delays-consulting-spend-amid-war-driven-fiscal-tightening" },
  { label: "McKinsey · McKinsey and HUMAIN to collaborate on AI transformations", url: "https://www.mckinsey.com/middle-east/media-center/mckinsey-and-humain-to-collaborate-on-delivering-ai-transformations-in-saudi-arabia" },
  { label: "TradeArabia · HUMAIN and Accenture to accelerate AI adoption", url: "https://tradearabia.com/News/462765/HUMAIN-Accenture-to-help-accelerate-AI-adoption-at-scale-in-Saudi-Arabia/IT" },
  { label: "EY · HUMAIN engages EY MENA (Sep 2026)", url: "https://www.ey.com/en_ae/newsroom/2026/09/humain-engages-ey-mena-to-develop-saudi-arabia-s-first-ai-native-business-process-outsourcing-service" },
  { label: "BCG · BCG expands Riyadh office (Sep 2026)", url: "https://www.bcg.com/press/17september2026-bcg-expands-riyadh-office-for-saudi-arabias-next-phase-of-growth" },
  { label: "PwC · Saudi localization plan is reshaping the consultancy sector", url: "https://www.pwc.com/m1/en/media-centre/articles/saudi-arabia-localization-plan-is-reshaping-consultancy-sector.html" },
  { label: "Enterprise · Scarce Saudi and AI talent setting the price (Nov 2026)", url: "https://enterpriseam.com/ksa/2026/11/08/saudi-arabias-tech-hiring-has-cooled-into-execution-mode-with-scarce-saudi-and-ai-talent-setting-the-price/" },
];

/** Section 8: market landscape, all figures from Credence Research (Saudi software consulting report, 2026). */
export const landscapeSource = { label: "Credence Research: Saudi Arabia Software Consulting Market (2026)", url: "https://www.credenceresearch.com/report/saudi-arabia-software-consulting-market" };

export const demandDrivers = [
  { v: "33.1%", t: "of Saudi establishments use AI", s: "2025 · GASTAT" },
  { v: "61% · 53%", t: "AI use in ICT · finance & insurance", s: "2025 · GASTAT" },
  { v: "#2", t: "World Bank GovTech Maturity Index", s: "2025 · up from #49 in 2020" },
  { v: "45.2%", t: "of internet users use AI tools", s: "2025 · 2× the prior year" },
];

export const regionShare = [
  { k: "Riyadh", v: 57, c: "#5B4BC4" },
  { k: "Eastern", v: 20, c: "#8A72FB" },
  { k: "Makkah", v: 15, c: "#B9AEFC" },
  { k: "Rest", v: 8, c: "#DCD6F5" },
];

export const fastestGrowing = [
  { k: "AI & data consulting", v: 13.75 },
  { k: "Healthcare", v: 13.31 },
  { k: "SMEs", v: 12.93 },
  { k: "Public cloud", v: 12.88 },
];

export const targetPriority = [
  { n: 1, k: "Government & public sector", why: "Largest buyer: 33% of spend" },
  { n: 2, k: "Telecom & technology", why: "Highest AI use: 61% of firms" },
  { n: 3, k: "Banking & insurance", why: "AI use 53% of firms" },
  { n: 4, k: "Healthcare", why: "Fastest-growing buyer: 13.3% CAGR" },
];

export const competitorGroups = [
  { k: "Global consultancies", c: "#382E68", names: ["Accenture", "IBM Consulting", "Deloitte", "PwC"], note: "Strategy + delivery at scale. Accenture named HUMAIN's AI partner (May 2026)." },
  { k: "Saudi integrators", c: "#0E7C86", names: ["Saudi Business Machines", "solutions by stc", "Ejada Systems", "Elm"], note: "Local presence and large implementation contracts." },
  { k: "Platform vendors", c: "#C2410C", names: ["SAP", "Oracle"], note: "Sell their own cloud and AI; advice tied to their platform." },
];

/** Competitor positioning map (qualitative placement, Claude's reading; x: generalist → AI specialist, y: local/lower price → global/premium). */
export const competitorMapGroups = [
  { id: "global", k: "Global consultancies", c: "#382E68" },
  { id: "saudi", k: "Saudi IT integrators", c: "#0E7C86" },
  { id: "naii", k: "AI & NAII specialists", c: "#C2410C" },
] as const;
export const competitorMap: { n: string; g: "global" | "saudi" | "naii"; x: number; y: number; site?: string }[] = [
  { n: "Accenture", g: "global", x: 58, y: 92 },
  { n: "Deloitte", g: "global", x: 46, y: 86 },
  { n: "PwC", g: "global", x: 36, y: 80 },
  { n: "IBM Consulting", g: "global", x: 66, y: 76 },
  { n: "solutions by stc", g: "saudi", x: 26, y: 64 },
  { n: "Elm", g: "saudi", x: 38, y: 56 },
  { n: "Saudi Business Machines", g: "saudi", x: 14, y: 50 },
  { n: "Ejada Systems", g: "saudi", x: 24, y: 40 },
  { n: "Expert Vision (EVC)", g: "naii", x: 66, y: 32, site: "evc" },
  { n: "Ejad Tech", g: "naii", x: 74, y: 20, site: "ejadtech.sa" },
  { n: "Kaizen", g: "naii", x: 58, y: 14, site: "kaizen.sa" },
  { n: "Octopus", g: "naii", x: 88, y: 26, site: "pioctopus.ai" },
  { n: "Nexroot", g: "naii", x: 84, y: 11, site: "nexroot.io" },
];

/** Evidence for the AI share of consulting used in TAM. */
export const aiShareRefs = {
  low: { v: 7.3, k: "Accenture", d: "GenAI bookings $5.9B of $80.6B, FY2025", url: "https://www.sec.gov/Archives/edgar/data/1467373/000146737325000213/q4fy25earnings8-kexhibit.htm" },
  high: { v: 25, k: "BCG", d: "~25% of 2025 revenue from AI (to Bloomberg, Apr 2026)", url: "https://www.metaintro.com/blog/bcg-25-percent-ai-revenue-consulting-jobs-2026" },
  credence: { url: "https://www.credenceresearch.com/report/saudi-arabia-software-consulting-market", up: "AI & data is the fastest-growing service in KSA (13.75% CAGR)", down: "Enterprise application implementation is the largest service (34% share)" },
};
