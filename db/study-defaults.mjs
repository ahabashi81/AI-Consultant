// Defaults for the "AI Consultation Market Study" page (/ai-market-study2). Editable from Settings.
export const settings = [
  { key: "s2ConsMarket2024", value: 4300, label: "Saudi consulting market 2024 (Source Global Research)", group: "AI Consultation Market Study", unit: "US$ millions", note: "study" },
  { key: "s2ConsGrowth2025", value: 13, label: "Consulting market growth 2025 (Source Global Research)", group: "AI Consultation Market Study", unit: "%", note: "study" },
  { key: "s2ConsGrowth2026", value: 13, label: "Consulting market growth 2026 (Source Global Research)", group: "AI Consultation Market Study", unit: "%", note: "study" },
  { key: "s2ConsGrowthLater", value: 8, label: "Consulting market growth 2027–2030", group: "AI Consultation Market Study", unit: "%", note: "planning" },
  { key: "s2AiShareSw", value: 13.5, label: "AI share of software consulting, 2027 (Credence base)", group: "AI Consultation Market Study", unit: "%", note: "planning" },
  { key: "s2Share2027", value: 7, label: "AI share of consulting, 2027", group: "AI Consultation Market Study", unit: "%", note: "planning" },
  { key: "s2TamGrowth", value: 11.95, label: "AI consulting market growth 2028–2030 (Credence software consulting CAGR)", group: "AI Consultation Market Study", unit: "%", note: "study" },
  { key: "s2Share2028", value: 9, label: "AI share of consulting, 2028", group: "AI Consultation Market Study", unit: "%", note: "planning" },
  { key: "s2Share2029", value: 12, label: "AI share of consulting, 2029", group: "AI Consultation Market Study", unit: "%", note: "planning" },
  { key: "s2Share2030", value: 15, label: "AI share of consulting, 2030", group: "AI Consultation Market Study", unit: "%", note: "planning" },
  { key: "s2SamEntities", value: 488, label: "Target large entities (named list)", group: "AI Consultation Market Study", unit: "entities", note: "study" },
  { key: "s2BuyRate2027", value: 40, label: "Entities buying AI advisory in 2027", group: "AI Consultation Market Study", unit: "%", note: "planning" },
  { key: "s2EngPerBuyer2027", value: 1, label: "Engagements per buying entity, 2027", group: "AI Consultation Market Study", unit: "engagements", note: "planning" },
  { key: "s2MarketPrice2027", value: 250, label: "Average market price per engagement, 2027", group: "AI Consultation Market Study", unit: "SAR thousands", note: "planning" },
  { key: "s2BuyRate2030", value: 60, label: "Entities buying AI advisory in 2030", group: "AI Consultation Market Study", unit: "%", note: "planning" },
  { key: "s2EngPerBuyer2030", value: 2, label: "Engagements per buying entity, 2030", group: "AI Consultation Market Study", unit: "engagements", note: "planning" },
  { key: "s2MarketPrice2030", value: 275, label: "Average market price per engagement, 2030", group: "AI Consultation Market Study", unit: "SAR thousands", note: "planning" },
  { key: "s2OurPriceK", value: 250, label: "Nabeh average price per engagement", group: "AI Consultation Market Study", unit: "SAR thousands", note: "planning" },
  { key: "s2Som27Deals", value: 14, label: "Engagements Nabeh wins in 2027", group: "AI Consultation Market Study", unit: "engagements", note: "planning" },
  { key: "s2Som30Deals", value: 45, label: "Engagements Nabeh wins in 2030", group: "AI Consultation Market Study", unit: "engagements", note: "planning" },
  { key: "s2ExistingClients", value: 210, label: "Nabeh existing clients", group: "AI Consultation Market Study", unit: "clients", note: "study" },
  { key: "s2OnDemandUtil", value: 25, label: "On-demand experts: share of time used", group: "AI Consultation Market Study", unit: "%", note: "planning" },
];

export const s2Market = [
  { inTam: true, key: "imarc", scope: "Core AI software & services", startYear: 2026, startUsdM: 1429.0, endYear: 2034, endUsdM: 4374.5, cagr: 15.01, url: "https://www.imarcgroup.com/saudi-arabia-artificial-intelligence-market" },
  { inTam: true, key: "mnm", scope: "Enterprise AI (hardware, software, services)", startYear: 2026, startUsdM: 3573.5, endYear: 2031, endUsdM: 21394.5, cagr: 29.1, url: "https://www.marketsandmarkets.com/Market-Reports/geography/artificial-intelligence-market/SAUDI-ARABIA" },
  { inTam: true, key: "idc", scope: "IT services (all)", startYear: 2022, startUsdM: 4159.6, endYear: 2027, endUsdM: 6400, cagr: 9.0, url: "https://www.idc.com/resource-center/press-releases/saudi-arabia-leads-it-services-growth-in-the-middle-east-and-africa/" },
  { inTam: true, key: "credence", scope: "Software consulting", startYear: 2026, startUsdM: 2750, endYear: 2035, endUsdM: 7590, cagr: 11.95, url: "https://www.credenceresearch.com/report/saudi-arabia-software-consulting-market" },
  { inTam: true, key: "gov", scope: "AI governance", startYear: 2024, startUsdM: 9.84, endYear: 2029, endUsdM: 67.71, cagr: 47.1, url: "https://www.marketsandmarkets.com/Market-Reports/geography/ai-governance-market/saudi-arabia" },
];

export const s2Package = [
  { name: "NAII Assessment & Enablement", duration: "6–10 weeks", sarLowK: 100, sarHighK: 250, target: "Government sector" },
  { name: "AI Maturity & Readiness Assessment", duration: "3–6 weeks", sarLowK: 80, sarHighK: 150, target: "Government and private sector" },
  { name: "AI Strategy & Use-Case Roadmap", duration: "4–8 weeks", sarLowK: 120, sarHighK: 280, target: "Government and private sector" },
  { name: "AI Risk Framework Enablement", duration: "6–12 weeks", sarLowK: 150, sarHighK: 350, target: "Government and private sector" },
];

export const s2Team = [
  { role: "AI Consulting Lead", allocation: "Full time", monthlySar: 40000, kind: "core" },
  { role: "Project Manager", allocation: "25%", monthlySar: 7000, kind: "core" },
  { role: "Business Analyst", allocation: "25%", monthlySar: 7000, kind: "core" },
  { role: "AI / Enterprise Solution Architect", allocation: "On-demand", monthlySar: 35000, kind: "ondemand" },
  { role: "AI Risk, Governance & Compliance Specialist", allocation: "On-demand", monthlySar: 35000, kind: "ondemand" },
  { role: "AI Data & Readiness Specialist", allocation: "On-demand", monthlySar: 35000, kind: "ondemand" },
];

export const s2Swot = [
  { quadrant: "S", chip: "210", text: "existing Nabeh clients to sell AI consulting into", url: "" },
  { quadrant: "S", chip: "4 services", text: "focused offerings aligned with SDAIA's NAII, readiness, strategy and AI risk", url: "" },
  { quadrant: "S", chip: "SAR 80–350K", text: "prices within the Saudi local benchmarks (NLAI, ZTABS, Shayntech)", url: "" },
  { quadrant: "S", chip: "SAR 0.96M", text: "lean yearly cost base, about 72% margin in 2027", url: "" },
  { quadrant: "W", chip: "1 FTE", text: "only one full-time lead; PM and BA at 25%", url: "" },
  { quadrant: "W", chip: "3 × 25%", text: "key expertise (architecture, risk, data) is on-demand, not in-house", url: "" },
  { quadrant: "W", chip: "3.5%", text: "SOM share of SAM in 2027: a new name in AI consulting", url: "" },
  { quadrant: "W", chip: "488 / 705", text: "target entities named so far", url: "" },
  { quadrant: "O", chip: "1.6 → 2.2B", text: "AI consulting market in SAR, 2027 to 2030", url: "" },
  { quadrant: "O", chip: "29.1%", text: "yearly growth of Saudi enterprise AI (MarketsandMarkets)", url: "https://www.marketsandmarkets.com/Market-Reports/geography/artificial-intelligence-market/SAUDI-ARABIA" },
  { quadrant: "O", chip: "47.1%", text: "yearly growth of AI governance, our risk framework service", url: "https://www.marketsandmarkets.com/Market-Reports/geography/ai-governance-market/saudi-arabia" },
  { quadrant: "O", chip: "197", text: "government and semi-government entities in the target list", url: "" },
  { quadrant: "T", chip: "May 2026", text: "government froze and delayed consulting spend and payments (fiscal tightening)", url: "https://www.consultancy-me.com/news/13502/saudi-government-freezes-and-delays-consulting-spend-amid-war-driven-fiscal-tightening" },
  { quadrant: "T", chip: "Big firms", text: "McKinsey, Accenture and EY partnered with HUMAIN on AI transformation; BCG expanded Riyadh", url: "https://www.mckinsey.com/middle-east/media-center/mckinsey-and-humain-to-collaborate-on-delivering-ai-transformations-in-saudi-arabia" },
  { quadrant: "T", chip: "40%", text: "Saudization quota on consulting jobs raises hiring cost and limits expat experts", url: "https://www.pwc.com/m1/en/media-centre/articles/saudi-arabia-localization-plan-is-reshaping-consultancy-sector.html" },
  { quadrant: "T", chip: "AI talent", text: "scarce Saudi and AI talent is pushing salaries up", url: "https://enterpriseam.com/ksa/2026/11/08/saudi-arabias-tech-hiring-has-cooled-into-execution-mode-with-scarce-saudi-and-ai-talent-setting-the-price/" },
];
