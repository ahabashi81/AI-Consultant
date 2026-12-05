// Narrative content and external market context (researched December 2026).
// Figures here are third-party facts with sources; the study's own numbers live in the database.

export interface Source { id: string; title: string; publisher: string; url: string; date: string }

export const sources: Source[] = [
  { id: "cme-gcc-2025", title: "Consulting market of GCC to grow by 12% to over $8 billion in 2025", publisher: "Consultancy-me.com (Source Global Research data)", url: "https://www.consultancy-me.com/news/11464/consulting-market-of-gcc-to-grow-by-12-to-over-8-billion-in-2025", date: "2025" },
  { id: "cme-freeze", title: "Saudi government freezes and delays consulting spend amid conflict-driven fiscal tightening", publisher: "Consultancy-me.com", url: "https://www.consultancy-me.com/news/13502/saudi-government-freezes-and-delays-consulting-spend-amid-war-driven-fiscal-tightening", date: "May 2026" },
  { id: "agbi-delivery", title: "Delivery replaces strategy for Saudi's competing consultants", publisher: "AGBI", url: "https://www.agbi.com/analysis/economy/2026/07/delivery-replaces-strategy-for-saudis-competing-consultants/", date: "Jul 2026" },
  { id: "naii", title: "SDAIA launches 'National AI Index' to measure Saudi government readiness for adopting AI", publisher: "Asharq Al-Awsat", url: "https://english.aawsat.com/node/5167662", date: "Jul 2025" },
  { id: "year-of-ai", title: "Saudi Arabia doubles down on AI ambitions; declares 2026 as the Year of AI", publisher: "MIT Sloan Management Review Middle East", url: "https://www.mitsloanme.com/article/saudi-arabia-doubles-down-on-ai-ambitions-declares-2026-as-the-year-of-ai/", date: "2026" },
  { id: "ai-growth", title: "Saudi Arabia ranks 5th worldwide in AI sector growth, leads Arab nations", publisher: "Arab News / SPA", url: "https://www.arabnews.pk/node/2625450", date: "Dec 2025" },
  { id: "humain", title: "HRH Crown Prince launches HUMAIN as global AI powerhouse", publisher: "Public Investment Fund", url: "https://www.pif.gov.sa/fr/news-and-insights/press-releases/2025/hrh-crown-prince-launches-humain-as-global-ai-powerhouse/", date: "May 2025" },
  { id: "elm-scai", title: "Saudi Company for Artificial Intelligence partners with Elm for AI in public sector", publisher: "Consultancy-me.com", url: "https://www.consultancy-me.com/news/9432/saudi-company-for-artificial-intelligence-partners-with-elm-for-al-in-public-sector", date: "" },
  // Sources cited in the original study
  { id: "gvr", title: "Saudi Arabia Enterprise AI Market Outlook (broader Enterprise AI market, not consulting-only)", publisher: "Grand View Research", url: "https://www.grandviewresearch.com/horizon/outlook/enterprise-artificial-intelligence-market/saudi-arabia", date: "" },
  { id: "dga", title: "Generative AI in Digital Government (broader GenAI market, not consulting-only)", publisher: "Digital Government Authority (DGA)", url: "https://dga.gov.sa/sites/default/files/2025-06/Generative%20AI%20in%C2%A0Digital%20Government-V1.0.pdf", date: "2025" },
  { id: "mordor", title: "Saudi Arabia Management Consulting Services Market (general consulting, not AI alone)", publisher: "Mordor Intelligence", url: "https://www.mordorintelligence.com/industry-reports/saudi-arabia-management-consulting-services-market", date: "" },
  { id: "cooper", title: "KSA Salary Guide 2024", publisher: "Cooper Fitch", url: "https://cooperfitch.ae/wp-content/uploads/2023/09/2024-KSA-Salary-Guide.pdf", date: "2024" },
  { id: "pros", title: "Saudi Salary Guide 2025", publisher: "The Professionals", url: "https://theprofessionals.sa/wp-content/uploads/2026/02/Salary-Guide-2025-The-Professionals.pdf", date: "2025" },
  { id: "salaryexpert", title: "AI Consultant salary estimate, Riyadh", publisher: "SalaryExpert", url: "https://www.salaryexpert.com/salary/job/artificial-intelligence-consultant/saudi-arabia/riyadh", date: "" },
  { id: "multiplier", title: "Saudi employer cost guidance", publisher: "Multiplier", url: "https://www.usemultiplier.com/saudi-arabia/cost-of-employment", date: "" },
];

export interface Driver { title: string; stat: string; statLabel: string; body: string; impact: "Tailwind" | "Headwind"; source: string }

export const drivers: Driver[] = [
  { title: "Saudi consulting market scale", stat: "$4.3bn", statLabel: "Saudi consulting revenue, 2024", body: "Saudi Arabia is the largest consulting market in the GCC, growing 14.1% in 2024 with 13% forecast for 2025. Two-thirds of surveyed clients expected more than 30% of their 2025 consulting budgets to go to AI adoption and implementation.", impact: "Tailwind", source: "cme-gcc-2025" },
  { title: "2026 declared the Year of AI", stat: "2026", statLabel: "Year of Artificial Intelligence (Cabinet)", body: "The Cabinet designated 2026 the Year of AI. Saudi Arabia ranked 14th in the 2025 Global AI Index, and government spending on emerging technologies rose by over 56% in 2024.", impact: "Tailwind", source: "year-of-ai" },
  { title: "National AI Index (NAII) by SDAIA", stat: "3 · 7 · 23", statLabel: "pillars · dimensions · sub-categories", body: "SDAIA launched the National AI Index in July 2025 to measure government entities' AI readiness and maturity on a recurring cycle. Every assessed entity needs gap analysis, evidence and an action plan: a direct demand driver for readiness and NAII enablement services.", impact: "Tailwind", source: "naii" },
  { title: "HUMAIN and national AI infrastructure", stat: "PIF", statLabel: "owner of HUMAIN, launched May 2025", body: "HUMAIN builds data centres, cloud and Arabic LLMs (ALLaM) and aims to speed up AI adoption across energy, healthcare, manufacturing and financial services. More local compute and models raise demand for strategy, architecture and use-case advice.", impact: "Tailwind", source: "humain" },
  { title: "AI sector momentum", stat: "#5", statLabel: "globally in AI sector growth (Global AI Index)", body: "Saudi Arabia ranks 5th globally and 1st in the Arab region for AI sector growth. A KPMG survey found 84% of Saudi CEOs ready to deploy AI responsibly versus 76% globally, which supports governance and responsible-AI services.", impact: "Tailwind", source: "ai-growth" },
  { title: "Government consulting spend restraint", stat: "May 2026", statLabel: "reported freeze on new consulting contracts", body: "Government entities, including PIF subsidiaries, were reportedly told to cut or freeze consultant payments and pause new contracts amid fiscal pressure (the Ministry of Finance disputed the report). Clients now favour fee-sensitive, delivery-linked work, which favours a lean, delivery-informed provider but lengthens public-sector sales cycles.", impact: "Headwind", source: "cme-freeze" },
  { title: "Shift from strategy to delivery", stat: "9–10%", statLabel: "Saudi consulting growth forecast, 2026", body: "Demand is moving from high-level strategy to implementation. Fees are tightening and clients scrutinise returns. Nabeh's ability to link advice to real AI delivery fits this shift, but pure strategy pricing should be avoided.", impact: "Headwind", source: "agbi-delivery" },
];

export const positioning = [
  "Established AI company with prior projects and practical AI solution experience across large and medium-sized entities.",
  "227 existing customer relationships that can support cross-selling, introductions and early reference engagements.",
  "Ability to connect advisory recommendations with real AI delivery, architecture and product capabilities.",
  "Local Saudi market understanding and potential support for government AI readiness and NAII-related initiatives.",
];

export const studyAssumptions = [
  "Target-account counts are planning estimates supplied for the study and should be validated and deduplicated before external use.",
  "Assumed annual consulting spend per account is not a published average; validate using Nabeh historical project values, client interviews and procurement benchmarks.",
  "The 227 existing customer relationships may overlap with the selected account universe and are not assumed to convert automatically.",
  "SAM of 700 accounts is a working filter that requires a named-account qualification exercise.",
  "10% SOM is an ambitious target; monitor pipeline coverage, proposal win rate, utilization, delivery margin and repeat business.",
  "Use phased hiring and shared resources first; add permanent roles only after pipeline and utilization support the investment.",
  "Confirm salary ranges, employer overhead, internal resource allocation, tax and revenue recognition with Finance and HR.",
];

export const gates = [
  { key: "gate1", label: "Gate 1", date: "Jun 2027" },
  { key: "gate2", label: "Gate 2", date: "Dec 2027" },
  { key: "gate3", label: "Gate 3", date: "Jun 2028" },
  { key: "gate4", label: "Gate 4", date: "Dec 2028" },
] as const;
