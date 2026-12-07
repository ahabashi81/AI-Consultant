// Independent copy of the AI Consultation market study data (7 Dec 2026), for page /ai-market-study2.
// Content of "Market Opportunity & Feasibility Study: Launching an AI Consulting Unit in Saudi Arabia (2026)",
// supplied on 6 Dec 2026. Figures are reproduced as given in the study.
export const SAR_PER_USD = 3.75;

export type SourceId = "mnm" | "imarc" | "gvr" | "sdaia" | "nca" | "dga" | "pif" | "sama" | "cst" | "tadawul" | "mc" | "ia";

export const ccoSources: { id: SourceId; n: number; name: string; title: string; detail: string; url: string; site: string }[] = [
  { id: "mnm", n: 1, name: "MarketsandMarkets™ (2026)", title: "Saudi Arabia Artificial Intelligence (AI) Market (2026–2031) – Report Code: TC 7894 SAU", detail: "$3,573.5M in 2026; $21,394.5M by 2031; 29.1% CAGR", url: "https://www.marketsandmarkets.com/Market-Reports/geography/artificial-intelligence-market/SAUDI-ARABIA", site: "marketsandmarkets.com" },
  { id: "imarc", n: 2, name: "IMARC Group (2026)", title: "Saudi Arabia Artificial Intelligence Market Size, Share, Trends and Forecast (2026–2034)", detail: "$1,429.0M baseline in 2026", url: "https://www.imarcgroup.com/saudi-arabia-artificial-intelligence-market", site: "imarcgroup.com" },
  { id: "gvr", n: 3, name: "Grand View Research (2026)", title: "Saudi Arabia Artificial Intelligence Market Size, Share & Trends Analysis Report (2026–2033)", detail: "$13,271.7M broad market in 2026", url: "https://www.grandviewresearch.com/industry-analysis/saudi-arabia-artificial-intelligence-market-report", site: "grandviewresearch.com" },
  { id: "sdaia", n: 4, name: "Saudi Data & AI Authority (SDAIA, 2026)", title: "State of AI in Saudi Arabia Report", detail: "97% gov adoption, 90% strategy, 77% governance, 63% compliance, 47 regulatory instruments, 313 data management offices, 180 Chief AI Officers", url: "https://sdaia.gov.sa/en/MediaCenter/KnowledgeCenter/ResearchLibrary/State-of-AI.pdf", site: "sdaia.gov.sa" },
  { id: "nca", n: 5, name: "National Cybersecurity Authority (NCA)", title: "Artificial Intelligence Cybersecurity Controls (AICC)", detail: "", url: "https://nca.gov.sa", site: "nca.gov.sa" },
  { id: "dga", n: 6, name: "Digital Government Authority (DGA)", title: "Digital Transformation Index & Government Entities Directory", detail: "", url: "https://dga.gov.sa", site: "dga.gov.sa" },
  { id: "pif", n: 7, name: "Public Investment Fund (PIF)", title: "Annual Report & Portfolio Companies Registry", detail: "220–225 portfolio companies; 103 established by PIF", url: "https://www.pif.gov.sa", site: "pif.gov.sa" },
  { id: "sama", n: 8, name: "Saudi Central Bank (SAMA) & Insurance Authority (IA)", title: "Licensed Banks, Digital Banks & Insurance Entities Registry", detail: "", url: "https://www.sama.gov.sa", site: "sama.gov.sa" },
  { id: "cst", n: 9, name: "Communications, Space & Technology Commission (CST)", title: "Saudi ICT Market & Licensed Providers Report", detail: "", url: "https://www.cst.gov.sa", site: "cst.gov.sa" },
  { id: "tadawul", n: 10, name: "Saudi Exchange (Tadawul)", title: "Main Market (TASI) & Parallel Market (Nomu) Listed Companies", detail: "", url: "https://www.saudiexchange.sa", site: "saudiexchange.sa" },
];

export const ccoSections = [
  { id: "summary", label: "Summary" },
  { id: "sizing", label: "Market sizing" },
  { id: "scope", label: "Scope & offerings" },
  { id: "competition", label: "Competition & pricing" },
  { id: "swot", label: "SWOT" },
  { id: "costs", label: "Team & costs" },
  { id: "roadmap", label: "Recommendation" },
  { id: "method", label: "Methodology" },
  { id: "references", label: "Sources" },
];

export const heroKpis: { label: string; value: string; sar: string; body: string; src: SourceId[] }[] = [
  { label: "KSA AI market size (2026)", value: "SAR 13.40B", sar: "$3.57B", body: "Projected to reach SAR 80.21B ($21.39B) by 2031 at 29.1% CAGR.", src: ["mnm"] },
  { label: "Consulting Total Addressable Market (TAM)", value: "SAR 1.34B – 2.01B", sar: "$357M – $536M", body: "Core AI strategy, governance, readiness & architecture advisory (modeled at 10%–15% of enterprise AI market).", src: ["mnm"] },
  { label: "Government AI adoption rate", value: "97%", sar: "90% have formal AI strategies", body: "97% of Saudi government entities actively adopt AI; 90% have formal AI strategies.", src: ["sdaia"] },
  { label: "Regulatory compliance gap", value: "47 instruments", sar: "Only 63% fully compliant", body: "47 national AI/Data regulatory instruments active, yet only 63% of entities have achieved full compliance, creating immediate advisory demand.", src: ["sdaia"] },
];

export const methodSteps = [
  { title: "Unit Scope & Value Proposition", body: "Define core consulting offerings and establish clear boundaries against traditional software/IT body-shopping." },
  { title: "Market Sizing (TAM / SAM / SOM)", body: "Quantify total KSA consulting spend, filter to high-purchasing-power target accounts, and model a realistic Year-1 capture target." },
  { title: "Competitive & Pricing Landscape", body: "Benchmark Global Consultancies, Local Tech Vendors, and System Integrators to position our \"Vendor-Agnostic\" sweet spot." },
  { title: "Strategic Fit (SWOT Analysis)", body: "Align internal company assets (existing client base, local compliance expertise) with market opportunities and talent risks." },
  { title: "Executive Recommendation (Go / No-Go)", body: "Provide a phased, low-risk launch roadmap with clear commercial gates." },
];

export const scorecard: { criterion: string; question: string; rating: string; evidence: string; src: SourceId[] }[] = [
  { criterion: "Demand Volume & Growth", question: "Are there recurring budgets and accelerating demand?", rating: "Very High", evidence: "29.1% CAGR (SAR 13.40B in 2026 to SAR 80.21B by 2031) + 97% public-sector AI adoption.", src: ["mnm", "sdaia"] },
  { criterion: "Regulatory Tailwinds", question: "Does compliance drive mandatory consulting spend?", rating: "Very High", evidence: "47 regulatory instruments & a 37% compliance gap (63% compliant vs. 100% mandated) drive immediate GRC advisory.", src: ["sdaia"] },
  { criterion: "Differentiation & Edge", question: "Can we win against Big-4 and local tech vendors?", rating: "High", evidence: "Vendor-agnostic advisory bridging strategy, NCA/SDAIA governance, and practical architecture at agile pricing.", src: [] },
  { criterion: "Customer Acquisition (CAC)", question: "Can we leverage our existing client relationships?", rating: "Favorable", evidence: "Cross-selling AI Readiness & Governance assessments to existing accounts drastically lowers CAC.", src: [] },
  { criterion: "Unit Economics & Margin", question: "Does consulting improve overall company gross margin?", rating: "High", evidence: "Pure advisory & architecture yield higher gross margins than hardware/license reselling.", src: [] },
];

export const pillars = [
  { title: "AI Strategy & Use-Case Roadmap", items: ["AI Maturity & Data Readiness Assessments.", "High-ROI Use-Case Discovery, prioritization, and business case modeling."] },
  { title: "AI Governance, Risk & Compliance (GRC)", items: ["Alignment with NCA Artificial Intelligence Cybersecurity Controls (AICC).", "Compliance with SDAIA AI Ethics Principles, NDMO Data Management Standards, and PDPL."] },
  { title: "Enterprise AI & Sovereign Architecture", items: ["Reference architectures for Enterprise RAG, Arabic/Domain LLMs, and MLOps/LLMOps.", "Sovereign AI & On-Premise / Local-Cloud deployment blueprints for regulated entities."] },
  { title: "Agentic Workflows & Operating Model Design", items: ["Transitioning enterprises from basic chatbots to production Multi-Agent Systems integrated with ERP/CRM workflows."] },
];

export const benchmarks: { label: string; value: string; sar: string; note: string; src: SourceId }[] = [
  { label: "Core Commercial Software & Services Baseline", value: "SAR 5.36B", sar: "$1.43B", note: "in 2026", src: "imarc" },
  { label: "Enterprise AI Market Baseline (Selected Benchmark)", value: "SAR 13.40B", sar: "$3.57B", note: "in 2026, reaching SAR 80.21B ($21.39B) by 2031 at 29.1% CAGR", src: "mnm" },
  { label: "Broad Infrastructure & Hardware-Inclusive Market", value: "SAR 49.77B", sar: "$13.27B", note: "in 2026", src: "gvr" },
];

export const tiers: { tier: string; name: string; def: string; usd: string; sar: string; basis: string; src: SourceId[] }[] = [
  { tier: "TAM", name: "Total Addressable Market", def: "Total annual KSA spend on AI consulting (strategy, governance, readiness, architecture design).", usd: "$357M – $536M", sar: "SAR 1.34B – 2.01B", basis: "Modeled at 10%–15% advisory share of the SAR 13.40B ($3.57B) KSA AI market.", src: ["mnm"] },
  { tier: "SAM", name: "Serviceable Addressable Market", def: "Consulting spend across ~600–750 high-purchasing-power KSA target entities matching our scope.", usd: "$140M – $220M", sar: "SAR 525M – 825M", basis: "Derived from official registries: DGA, PIF, SAMA, IA, CST, Saudi Exchange.", src: ["dga", "pif", "sama", "cst", "tadawul"] },
  { tier: "SOM", name: "Serviceable Obtainable Market (Year 1)", def: "Realistic Year-1 revenue target for the new consulting unit.", usd: "$1.5M – $3.0M", sar: "SAR 5.63M – 11.25M", basis: "Operational target: 8 to 15 consulting contracts at SAR 450K – 750K average deal size.", src: [] },
];

// Chart 1 (USD billions), as given in the study.
export const trajectory = [
  { year: "2026", usd: 3.5735 }, { year: "2027", usd: 4.61 }, { year: "2028", usd: 5.95 },
  { year: "2029", usd: 7.68 }, { year: "2030", usd: 9.92 }, { year: "2031", usd: 21.39 },
];
// Chart 2 (midpoints, USD millions).
export const funnel = [
  { name: "TAM", usd: 446.5, label: "TAM" }, { name: "SAM", usd: 180.0, label: "SAM" }, { name: "Year-1 SOM", usd: 2.25, label: "Year-1 SOM" },
];
// Chart 3.
export const samEntities = [
  { name: "Large Private Enterprises (TASI & Tier-1 Family Groups)", count: 340, pct: 49.6, source: "Saudi Exchange / MC" },
  { name: "Government Ministries, Authorities & Funds", count: 160, pct: 23.4, source: "DGA / my.gov.sa" },
  { name: "Semi-Government & PIF Portfolio / Giga-Projects", count: 100, pct: 14.6, source: "PIF Annual Report" },
  { name: "Banking, Insurance & Financial Institutions", count: 65, pct: 9.5, source: "SAMA / IA" },
  { name: "Telecom & Major Cloud/IT Providers", count: 40, pct: 5.8, source: "CST" },
];
// Chart 4 (% of government entities).
export const readiness = [
  { name: "AI Adoption", pct: 97 }, { name: "Formal AI Strategy", pct: 90 },
  { name: "Formal AI Governance", pct: 77 }, { name: "Full Regulatory Compliance", pct: 63 },
];

export const competitors = [
  { tier: "Global Strategy & Big-4", players: "McKinsey, BCG, Deloitte, PwC, EY, Accenture", strengths: "C-suite brand trust, deep global strategy frameworks.", gap: "Very high fees, slower execution, often theoretical.", sweet: "Big-4 rigor + local regulatory depth at 30%–40% more agile pricing." },
  { tier: "Local/Regional AI Product Vendors", players: "Elm, Thiqah, Mozn, Lucidya, local AI shops", strengths: "Strong local presence, proprietary products & dev teams.", gap: "Advisory is often biased toward selling their own software.", sweet: "100% Vendor-Agnostic advice focused purely on client ROI & best-fit architecture." },
  { tier: "System Integrators & Cloud Providers", players: "solutions by stc, MIS, 2P, Hyperscaler Partners", strengths: "Massive infrastructure & implementation capacity.", gap: "Focus on licenses/infra rather than governance & operating models.", sweet: "Upstream advisory layer that defines architecture & governance before SI rollout." },
];

export const packages = [
  { name: "AI Maturity & Readiness Assessment", duration: "4 – 6 Weeks", sar: "SAR 150,000 – 300,000", usd: "$40K – $80K", role: "Fast-entry \"Land & Expand\" wedge offer." },
  { name: "AI Strategy & Use-Case Roadmap", duration: "8 – 12 Weeks", sar: "SAR 350,000 – 750,000", usd: "$93K – $200K", role: "Core flagship engagement for Ministries, Banks & Enterprises." },
  { name: "AI Governance & Compliance (SDAIA / NCA AICC)", duration: "8 – 16 Weeks", sar: "SAR 400,000 – 900,000", usd: "$107K – $240K", role: "High-demand regulatory compliance for regulated sectors." },
  { name: "Enterprise AI Architecture & PoC Blueprint", duration: "6 – 12 Weeks", sar: "SAR 300,000 – 650,000", usd: "$80K – $173K", role: "Bridge to production & multi-agent deployment." },
  { name: "Executive AI Advisory Retainer", duration: "Monthly / Quarterly", sar: "SAR 45,000 – 90,000 / mo", usd: "$12K – $24K / mo", role: "Ongoing AI committee & RFP evaluation support." },
];

export const swot: { key: string; title: string; items: { text: string; src?: SourceId }[] }[] = [
  { key: "s", title: "Strengths", items: [
    { text: "Existing Client Base: Immediate warm-outreach pipeline allowing cross-selling without heavy marketing spend." },
    { text: "Local Regulatory Mastery: Deep familiarity with SDAIA AI Ethics, NCA AICC controls, and KSA data sovereignty rules." },
    { text: "End-to-End Credibility: Ability to connect advisory blueprints to real engineering execution when requested." },
  ] },
  { key: "w", title: "Weaknesses", items: [
    { text: "New Advisory Brand Identity: Need to establish standalone market positioning as an independent \"AI Consultancy\" rather than just an IT vendor." },
    { text: "Executive Front-End Talent: Requires dedicated principal/partner-level consultants capable of leading C-suite workshops." },
  ] },
  { key: "o", title: "Opportunities", items: [
    { text: "29.1% Market Growth: Rapidly expanding enterprise AI budgets across Vision 2030 entities.", src: "mnm" },
    { text: "37% Governance Compliance Gap: High demand for helping entities close the gap between having an AI strategy (90%) and achieving full compliance (63%).", src: "sdaia" },
    { text: "Shift to Agentic AI: Enterprises moving from stalled chatbots to multi-agent automation need architectural guidance." },
  ] },
  { key: "t", title: "Threats", items: [
    { text: "Talent Scarcity & Cost: High competition and salary inflation for senior AI architects/consultants in Riyadh." },
    { text: "Long Public-Sector Procurement Cycles: RFPs in ministries can take 3–6 months to award." },
    { text: "Perception Risk: Clients confusing independent consulting with software sales pitches." },
  ] },
];

export const phases = [
  { phase: "Phase 1", title: "Foundation & Playbook Packaging", months: "Months 1–2", items: ["Finalize the 4 service packages (prioritizing AI Readiness and SDAIA/NCA Governance).", "Ring-fence a lean core team (1 Unit Lead / Principal Architect + 2 Senior Consultants) utilizing existing internal talent.", "Build standardized assessment toolkits and executive pitch decks."], gate: "" },
  { phase: "Phase 2", title: "Warm Account Activation", months: "Months 3–4", items: ["Pitch AI Readiness & Governance Assessments to 15–20 existing company clients."], gate: "Gate 1 Target: Close 2–3 initial advisory contracts (SAR 600K–1.2M) to validate pricing and generate local case studies." },
  { phase: "Phase 3", title: "Open-Market Scale-Up", months: "Months 5–6", items: ["Expand outreach to Tier-1 target accounts (Banks, Telecoms, Semi-Gov) and strategic RFPs."], gate: "Gate 2 Trigger: Unlock incremental headcount hiring only once qualified pipeline coverage exceeds 3x quarterly revenue target." },
];

// Section 7: team & initial operating costs (SAR), supplied by Anas on 6 Dec 2026.
export const coreTeam = [
  { role: "AI Consulting Practice Lead", fte: "0.5 FTE shared initially", monthly: 18000 },
  { role: "AI Strategy & Readiness Consultant", fte: "1.0 FTE core", monthly: 28000 },
  { role: "AI Governance & Compliance Specialist", fte: "0.5 FTE shared", monthly: 15000 },
  { role: "BD / Presales & PMO Support", fte: "0.25 FTE shared", monthly: 7000 },
];
export const onDemand = [
  { role: "AI / Enterprise Solution Architect", monthly: "SAR 12,000 – 20,000 / month when active", six: "~SAR 60,000 – 100,000 over 6 months", low: 60000, high: 100000 },
  { role: "Specialized SME / Agentic & Sector Engineer", monthly: "SAR 10,000 – 18,000 / month when active", six: "~SAR 40,000 – 80,000 over 6 months", low: 40000, high: 80000 },
];
export const nonHeadcount = { label: "AI/LLM sandbox, assessment frameworks, and GTM materials", monthly: "SAR 15,000 – 25,000 / month", six: "~SAR 90,000 – 150,000 over 6 months", low: 90000, high: 150000 };
export const costSummary = [
  { label: "Core + Non-Headcount Monthly Burn", value: "SAR 83,000 – 93,000 / month" },
  { label: "Monthly Burn When On-Demand Specialists Are Active", value: "SAR 105,000 – 131,000 / month" },
  { label: "Total Estimated Initial Operating Cost (First 6 Months)", value: "SAR 598,000 – 738,000" },
];

// Decision scorecard with a visible metric and target per criterion.
// Targets marked "threshold" are planning thresholds used to judge the metric; the rest come from the study's own plan.
export const decisionScores: {
  criterion: string; question: string; rating: string; metric: string; metricLabel: string;
  target: string; status: string; tone: "good" | "gap" | "plan";
  bar?: { value: number; max: number; marker: number; valueLabel: string; markerLabel: string };
  src: SourceId[];
}[] = [
  { criterion: "Demand Volume & Growth", question: "Are there recurring budgets and accelerating demand?", rating: "Very High",
    metric: "29.1%", metricLabel: "annual growth of the KSA AI market (CAGR), with 97% public-sector AI adoption",
    target: "Threshold: ≥ 15% annual growth", status: "Above threshold", tone: "good",
    bar: { value: 29.1, max: 35, marker: 15, valueLabel: "29.1%", markerLabel: "15%" }, src: ["mnm", "sdaia"] },
  { criterion: "Regulatory Tailwinds", question: "Does compliance drive mandatory consulting spend?", rating: "Very High",
    metric: "37%", metricLabel: "compliance gap: 63% of entities fully compliant across 47 regulatory instruments",
    target: "Mandate: 100% compliance", status: "Gap = advisory demand", tone: "gap",
    bar: { value: 63, max: 100, marker: 100, valueLabel: "63% compliant", markerLabel: "100%" }, src: ["sdaia"] },
  { criterion: "Differentiation & Edge", question: "Can we win against Big-4 and local tech vendors?", rating: "High",
    metric: "30–40%", metricLabel: "more agile pricing than Big-4, with vendor-agnostic advice and local regulatory depth",
    target: "Threshold: ≥ 30% below Big-4 fees", status: "On threshold", tone: "good",
    bar: { value: 35, max: 50, marker: 30, valueLabel: "30–40%", markerLabel: "30%" }, src: [] },
  { criterion: "Customer Acquisition (CAC)", question: "Can we leverage our existing client relationships?", rating: "Favorable",
    metric: "15–20", metricLabel: "existing clients to cross-sell AI Readiness & Governance assessments, which lowers CAC",
    target: "Gate 1: close 2–3 contracts (SAR 600K–1.2M) in months 3–4", status: "Target to prove", tone: "plan",
    bar: { value: 3, max: 20, marker: 2, valueLabel: "2–3 of 15–20", markerLabel: "Gate 1" }, src: [] },
  { criterion: "Unit Economics & Margin", question: "Does consulting improve overall company gross margin?", rating: "High",
    metric: "SAR 450K–750K", metricLabel: "average deal size; pure advisory yields higher margins than hardware/license reselling",
    target: "Year-1: 8–15 contracts = SAR 5.63M–11.25M", status: "Target to prove", tone: "plan", src: [] },
];
