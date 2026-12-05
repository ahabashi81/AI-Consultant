// Default values. "study" = taken from the feasibility study (v3).
// "planning" = planning assumptions added to complete the business case.
// Every value here can be changed later from the Settings page.

export const settings = [
  // Market (study)
  { key: "samAccounts", value: 700, label: "SAM: serviceable accounts", group: "Market", unit: "accounts", note: "study" },
  { key: "blendedSpend", value: 150000, label: "SAM: blended annual spend per account", group: "Market", unit: "SAR", note: "study" },
  { key: "somPct", value: 10, label: "SOM: target capture of SAM by 2030", group: "Market", unit: "%", note: "study" },
  // Market opportunity1 (new entity numbers)
  { key: "m1Accounts", value: 1000, label: "Target accounts (≈ average of all Saudi entities on the first page)", group: "Market opportunity1", unit: "accounts", note: "planning" },
  { key: "m1SamAccounts", value: 350, label: "SAM: serviceable accounts (35% of target, same ratio as the study's 700 of 2,000)", group: "Market opportunity1", unit: "accounts", note: "planning" },
  { key: "m1BlendedSpend", value: 150000, label: "SAM: blended annual spend per account", group: "Market opportunity1", unit: "SAR", note: "study" },
  { key: "m1SomPct", value: 10, label: "SOM: target capture of SAM by 2030", group: "Market opportunity1", unit: "%", note: "study" },
  { key: "existingCustomers", value: 227, label: "Nabeh existing customer relationships", group: "Market", unit: "customers", note: "study" },

  // Cost envelope (study)
  { key: "overheadLowPct", value: 12, label: "Employer overhead allowance (low)", group: "Costs", unit: "%", note: "study" },
  { key: "overheadHighPct", value: 15, label: "Employer overhead allowance (high)", group: "Costs", unit: "%", note: "study" },
  { key: "setupLow", value: 150000, label: "One-time setup cost (low)", group: "Costs", unit: "SAR", note: "study" },
  { key: "setupHigh", value: 250000, label: "One-time setup cost (high)", group: "Costs", unit: "SAR", note: "study" },
  { key: "otherOpexLow", value: 200000, label: "Other annual operating expenses (low)", group: "Costs", unit: "SAR", note: "study" },
  { key: "otherOpexHigh", value: 350000, label: "Other annual operating expenses (high)", group: "Costs", unit: "SAR", note: "study" },

  // Capacity & hiring (planning)
  { key: "workingDays", value: 220, label: "Working days per consultant per year", group: "Capacity & hiring", unit: "days", note: "planning" },
  { key: "dayRate", value: 7500, label: "Blended realised day rate", group: "Capacity & hiring", unit: "SAR", note: "planning" },
  { key: "newHireMonthly", value: 26000, label: "Monthly salary per additional consultant", group: "Capacity & hiring", unit: "SAR", note: "planning" },
  { key: "salaryEscalationPct", value: 3, label: "Annual salary escalation", group: "Capacity & hiring", unit: "%", note: "planning" },
  { key: "supportRatio", value: 4, label: "Added consultants per added manager / BD / PMO role", group: "Capacity & hiring", unit: "ratio", note: "planning" },
  { key: "supportMonthly", value: 30000, label: "Monthly salary per added manager / BD / PMO role", group: "Capacity & hiring", unit: "SAR", note: "planning" },
  { key: "hiringTolerance", value: 0.25, label: "Capacity gap absorbed before hiring (FTE)", group: "Capacity & hiring", unit: "FTE", note: "planning" },

  // Delivery economics (planning)
  { key: "subcontractPct", value: 10, label: "Share of revenue delivered by subcontractors", group: "Delivery economics", unit: "%", note: "planning" },
  { key: "subcontractCostPct", value: 75, label: "Subcontractor cost as % of subcontracted revenue", group: "Delivery economics", unit: "%", note: "planning" },
  { key: "variableOpexPct", value: 4, label: "Variable costs (travel, bids, workshops) as % of revenue", group: "Delivery economics", unit: "%", note: "planning" },
  { key: "corporateAllocationPct", value: 5, label: "Corporate overhead allocation (office, IT, finance, legal) as % of revenue", group: "Delivery economics", unit: "%", note: "planning" },
  { key: "dsoDays", value: 120, label: "Average collection period (DSO)", group: "Delivery economics", unit: "days", note: "planning" },

  // Sales funnel (planning)
  { key: "qualifiedPct", value: 40, label: "Existing customers qualified for AI advisory", group: "Sales funnel", unit: "%", note: "planning" },
  { key: "opportunityPct", value: 45, label: "Qualified accounts that become opportunities", group: "Sales funnel", unit: "%", note: "planning" },
  { key: "proposalPct", value: 70, label: "Opportunities that reach a formal proposal", group: "Sales funnel", unit: "%", note: "planning" },
];

export const segments = [
  { name: "Government & quasi-government", fullUniverse: 300, selectedAccounts: 300, spendPerAccount: 250000, rationale: "Priority for NAII, AI readiness, strategy, governance and roadmap services" },
  { name: "Large private-sector organizations", fullUniverse: 650, selectedAccounts: 650, spendPerAccount: 200000, rationale: "High-value enterprise advisory opportunities" },
  { name: "Selected medium-sized organizations", fullUniverse: 1500, selectedAccounts: 1050, spendPerAccount: 75000, rationale: "Selected organizations with suitable scale, readiness and buying potential" },
];

export const roles = [
  { name: "AI Consulting Practice Lead", staffing: "1 permanent", fte: 1, monthlyCost: 35000, deliveryShare: 0.3, permanent: true },
  { name: "AI Strategy / Assessment Consultant", staffing: "1 permanent", fte: 1, monthlyCost: 27000, deliveryShare: 1, permanent: true },
  { name: "AI / Enterprise Architect", staffing: "0.5 FTE shared", fte: 0.5, monthlyCost: 18000, deliveryShare: 1, permanent: false },
  { name: "AI Governance / NAII Specialist", staffing: "0.5 FTE shared", fte: 0.5, monthlyCost: 16000, deliveryShare: 1, permanent: false },
  { name: "Business Development / Sales", staffing: "0.25 FTE shared", fte: 0.25, monthlyCost: 8000, deliveryShare: 0, permanent: false },
  { name: "PMO / Admin Support", staffing: "0.2 FTE shared", fte: 0.2, monthlyCost: 4000, deliveryShare: 0, permanent: false },
];

export const services = [
  { name: "AI Readiness & Maturity Assessment", scope: "Assess capabilities, maturity, gaps and readiness actions", priorityClients: "Government and enterprise", feeLow: 120000, feeHigh: 280000, durationWeeks: 6, mixPct: 25 },
  { name: "AI Strategy & Roadmap", scope: "Vision, priorities, initiatives, operating model and phased roadmap", priorityClients: "Large organizations", feeLow: 350000, feeHigh: 750000, durationWeeks: 12, mixPct: 20 },
  { name: "AI Use-Case Discovery & Business Case", scope: "Identify opportunities, prioritize value, estimate benefits and feasibility", priorityClients: "All target segments", feeLow: 120000, feeHigh: 300000, durationWeeks: 6, mixPct: 20 },
  { name: "AI Governance & Responsible AI", scope: "Governance framework, policies, risk controls and accountability", priorityClients: "Government and regulated sectors", feeLow: 180000, feeHigh: 400000, durationWeeks: 8, mixPct: 15 },
  { name: "NAII Assessment & Enablement", scope: "Gap assessment, evidence mapping, action plan and readiness support", priorityClients: "Government entities", feeLow: 150000, feeHigh: 350000, durationWeeks: 8, mixPct: 12 },
  { name: "AI / Enterprise Architecture Advisory", scope: "Target architecture, platform and integration guidance, vendor-neutral design", priorityClients: "Large and complex organizations", feeLow: 250000, feeHigh: 550000, durationWeeks: 10, mixPct: 8 },
];

export const yearPlans = [
  { year: 2027, revenueTarget: 3000000, engagementsLow: 10, engagementsHigh: 15, focus: "Package initial offers; cross-sell into 227 customer relationships; secure lighthouse engagements" },
  { year: 2028, revenueTarget: 4500000, engagementsLow: 15, engagementsHigh: 20, focus: "Expand account penetration; build NAII and readiness pipeline; establish references" },
  { year: 2029, revenueTarget: 7500000, engagementsLow: 20, engagementsHigh: 28, focus: "Scale government and enterprise consulting; repeat and follow-on advisory work" },
  { year: 2030, revenueTarget: 10500000, engagementsLow: 25, engagementsHigh: 35, focus: "Established practice with repeat clients, partner channels and broader strategic engagements" },
];

export const scenarios = [
  { key: "conservative", name: "Conservative", revenueFactor: 0.6, utilization: 60, winRate: 20, feeFactor: 0.9, description: "Slower public-sector procurement, consulting spend restraint, smaller deals." },
  { key: "base", name: "Base", revenueFactor: 1, utilization: 65, winRate: 30, feeFactor: 1, description: "Revenue targets as set in the study, with phased hiring to deliver them." },
  { key: "optimistic", name: "Optimistic", revenueFactor: 1.25, utilization: 70, winRate: 35, feeFactor: 1.05, description: "Strong NAII and Year-of-AI demand, faster conversion of existing customers." },
];

export const risks = [
  { title: "Public-sector consulting spend restraint or payment delays", category: "Market", likelihood: 4, impact: 4, mitigation: "Balance pipeline with private sector; favour fixed-scope, milestone-billed work; track DSO monthly", owner: "Practice Lead / Finance" },
  { title: "Revenue targets exceed delivery capacity", category: "Delivery", likelihood: 4, impact: 4, mitigation: "Hiring plan tied to signed backlog; subcontractor bench; 6-month capacity review", owner: "Practice Lead / HR" },
  { title: "Low conversion of the 227 existing customers", category: "Commercial", likelihood: 3, impact: 4, mitigation: "Account segmentation, packaged entry offers (readiness, NAII), executive sponsor per key account", owner: "Business Development" },
  { title: "Competition from Big 4, strategy houses and national champions", category: "Market", likelihood: 4, impact: 3, mitigation: "Position on delivery-informed advice and price; partner where we cannot lead", owner: "Practice Lead" },
  { title: "Difficulty hiring senior Saudi AI advisory talent", category: "People", likelihood: 3, impact: 4, mitigation: "Early hiring pipeline, Saudization-aware plan, grow internal talent from delivery teams", owner: "HR" },
  { title: "Shared resources pulled back to product/delivery work", category: "Delivery", likelihood: 3, impact: 3, mitigation: "Formal allocation agreement and internal chargeback", owner: "Management" },
  { title: "Price pressure and performance-linked fee demands", category: "Commercial", likelihood: 3, impact: 3, mitigation: "Clear packaged pricing, value-based business cases, scope control", owner: "Practice Lead" },
  { title: "Advisory seen as conflicted with Nabeh's own products", category: "Reputation", likelihood: 2, impact: 3, mitigation: "Vendor-neutral methodology and disclosure policy", owner: "Practice Lead" },
  { title: "AI regulation changes (PDPL, SDAIA AI ethics, sector rules)", category: "Regulatory", likelihood: 2, impact: 2, mitigation: "Governance specialist tracks updates; turn into service offers", owner: "Governance Specialist" },
];

export const kpis = [
  { name: "Qualified pipeline value", unit: "SAR m", gate1: 3, gate2: 6, gate3: 9, gate4: 13, note: "Open, qualified opportunities" },
  { name: "Signed engagements (cumulative)", unit: "count", gate1: 3, gate2: 10, gate3: 17, gate4: 25, note: "Since launch" },
  { name: "Revenue recognised (cumulative)", unit: "SAR m", gate1: 0.8, gate2: 3, gate3: 5.2, gate4: 7.5, note: "Since launch" },
  { name: "Proposal win rate", unit: "%", gate1: 25, gate2: 30, gate3: 30, gate4: 32, note: "Rolling 6 months" },
  { name: "Billable utilization", unit: "%", gate1: 50, gate2: 60, gate3: 65, gate4: 65, note: "Delivery staff" },
  { name: "Existing customers converted", unit: "count", gate1: 3, gate2: 8, gate3: 12, gate4: 16, note: "From the 227 relationships" },
  { name: "Delivery margin", unit: "%", gate1: 15, gate2: 25, gate3: 30, gate4: 32, note: "Revenue less direct delivery cost" },
  { name: "Client satisfaction (CSAT)", unit: "/5", gate1: 4.2, gate2: 4.3, gate3: 4.4, gate4: 4.5, note: "Post-engagement survey" },
];

export const competitors = [
  { name: "Nabeh AI Consulting", type: "AI company + advisory", strengths: "Delivery-informed advice, 227 relationships, local presence, competitive pricing", weaknesses: "New consulting brand, small team, few advisory references", priceLevel: 2, aiDelivery: 4, localPresence: 4, isNabeh: true },
  { name: "Big 4 (Deloitte, PwC, EY, KPMG)", type: "Global professional services", strengths: "Brand, scale, government frameworks, broad AI practices", weaknesses: "High fees; scrutiny of advisory spend; delivery handed to others", priceLevel: 4, aiDelivery: 3, localPresence: 5, isNabeh: false },
  { name: "Strategy houses (McKinsey, BCG, Bain)", type: "Management consulting", strengths: "C-suite access, AI labs (QuantumBlack, BCG X)", weaknesses: "Highest fees; most exposed to consulting spend restraint", priceLevel: 5, aiDelivery: 4, localPresence: 4, isNabeh: false },
  { name: "Elm", type: "National tech champion (PIF)", strengths: "Government relationships, scale, AI products and digital services", weaknesses: "Product/implementation focus rather than independent advisory", priceLevel: 3, aiDelivery: 4, localPresence: 5, isNabeh: false },
  { name: "Thiqah", type: "Government-owned business services", strengths: "Government entity access, digital transformation delivery", weaknesses: "Broad portfolio; AI advisory depth still building", priceLevel: 3, aiDelivery: 2, localPresence: 5, isNabeh: false },
  { name: "Local AI firms & boutiques", type: "Specialist AI / data firms", strengths: "Agile, low cost, technical depth", weaknesses: "Limited strategy and governance credentials", priceLevel: 2, aiDelivery: 3, localPresence: 3, isNabeh: false },
];

// Nabeh's consulting service lines shown on the first page (provided by Nabeh).
export const offerings = [
  { name: "NAII Assessment & Enablement", summary: "Get government entities ready for SDAIA's National AI Index and close the gaps.", scope: "Assess current readiness against the relevant National AI Index requirements, identify gaps, and support a prioritized improvement roadmap and evidence preparation.", targetClients: "Government entities" },
  { name: "AI Readiness, Strategy & Roadmap", summary: "Know where you stand on AI and where to go next.", scope: "Assess organizational AI maturity across strategy, data, technology, people, governance, and operating model; define AI vision, priorities, initiatives, roadmap, and investment considerations.", targetClients: "Government, semi-government, and private sector" },
  { name: "AI Use-Case Discovery & Business Value", summary: "Find the AI use cases worth investing in, with the numbers to back them.", scope: "Identify and prioritize AI use cases; assess business value, feasibility, risks, and develop indicative business cases to support investment decisions.", targetClients: "All target segments" },
];

// Market opportunity1: annual AI consulting spend per account, by sector of the Saudi entities data.
export const sectorSpend = [
  { sector: "Government", spendPerAccount: 250000, rationale: "Study's government spend level; priority for NAII, readiness, strategy and governance" },
  { sector: "Semi-government & Vision 2030 projects", spendPerAccount: 250000, rationale: "Study's government & quasi-government spend level; giga-projects and PIF companies" },
  { sector: "Banking & financial", spendPerAccount: 200000, rationale: "Study's large private-sector spend level; regulated, data-rich sector" },
  { sector: "Telecom", spendPerAccount: 200000, rationale: "Study's large private-sector spend level" },
  { sector: "Large private sector", spendPerAccount: 200000, rationale: "Study's large private-sector spend level; listed and large companies" },
];
