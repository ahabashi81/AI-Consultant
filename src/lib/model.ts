// Pure financial model for the AI Consulting Unit.
// No database access here: everything derives from the Inputs object,
// so every page shows numbers from the same calculation.

export type Settings = Record<string, number>;

export interface Segment { id: number; name: string; fullUniverse: number; selectedAccounts: number; spendPerAccount: number; rationale: string }
export interface Role { id: number; name: string; staffing: string; fte: number; monthlyCost: number; deliveryShare: number; permanent: boolean }
export interface Service { id: number; name: string; scope: string; priorityClients: string; feeLow: number; feeHigh: number; durationWeeks: number; mixPct: number }
export interface YearPlan { year: number; revenueTarget: number; engagementsLow: number; engagementsHigh: number; focus: string }
export interface Scenario { id: number; key: string; name: string; revenueFactor: number; utilization: number; winRate: number; feeFactor: number; description: string }

export interface Inputs {
  settings: Settings;
  segments: Segment[];
  roles: Role[];
  services: Service[];
  years: YearPlan[];
  scenarios: Scenario[];
}

const s = (set: Settings, key: string, fallback = 0) => (Number.isFinite(set[key]) ? set[key] : fallback);
const mid = (a: number, b: number) => (a + b) / 2;

export function market(inp: Inputs) {
  const segs = inp.segments.map((g) => ({ ...g, tam: g.selectedAccounts * g.spendPerAccount }));
  const tam = segs.reduce((a, g) => a + g.tam, 0);
  const selectedAccounts = segs.reduce((a, g) => a + g.selectedAccounts, 0);
  const fullUniverse = segs.reduce((a, g) => a + g.fullUniverse, 0);
  const samAccounts = s(inp.settings, "samAccounts");
  const sam = samAccounts * s(inp.settings, "blendedSpend");
  const somPct = s(inp.settings, "somPct");
  const som = sam * (somPct / 100);
  return { segments: segs, tam, sam, som, somPct, samAccounts, selectedAccounts, fullUniverse };
}

/** Market opportunity1: sizes the market from the Saudi entities data (sector averages) scaled to a target account count. */
export interface SectorUniverse { sector: string; universe: number }
export interface SectorSpend { sector: string; spendPerAccount: number; rationale: string }
export function market1(settings: Record<string, number>, universe: SectorUniverse[], spend: SectorSpend[]) {
  const fullUniverse = universe.reduce((a, u) => a + u.universe, 0);
  const accounts = s(settings, "m1Accounts");
  // Allocate the target accounts across sectors by their share of the universe (largest remainder, so it sums exactly).
  const raw = universe.map((u) => (fullUniverse ? (accounts * u.universe) / fullUniverse : 0));
  const alloc = raw.map(Math.floor);
  let left = Math.round(accounts) - alloc.reduce((a, b) => a + b, 0);
  raw.map((r, i) => ({ i, f: r - Math.floor(r) })).sort((a, b) => b.f - a.f).forEach(({ i }) => { if (left > 0) { alloc[i]++; left--; } });
  const segments = universe.map((u, i) => {
    const sp = spend.find((x) => x.sector === u.sector);
    const spendPerAccount = sp?.spendPerAccount ?? 0;
    return { name: u.sector, fullUniverse: u.universe, selectedAccounts: alloc[i], spendPerAccount, rationale: sp?.rationale ?? "", tam: alloc[i] * spendPerAccount };
  });
  const tam = segments.reduce((a, g) => a + g.tam, 0);
  const selectedAccounts = segments.reduce((a, g) => a + g.selectedAccounts, 0);
  const samAccounts = s(settings, "m1SamAccounts");
  const blendedSpend = s(settings, "m1BlendedSpend");
  const sam = samAccounts * blendedSpend;
  const somPct = s(settings, "m1SomPct");
  return { segments, tam, sam, som: sam * (somPct / 100), somPct, samAccounts, blendedSpend, selectedAccounts, fullUniverse };
}

export function costBasis(inp: Inputs) {
  const set = inp.settings;
  const overheadPct = mid(s(set, "overheadLowPct"), s(set, "overheadHighPct"));
  const roleRows = inp.roles.map((r) => ({ ...r, annual: r.monthlyCost * 12, deliveryFte: r.fte * r.deliveryShare }));
  const salaryAnnual = roleRows.reduce((a, r) => a + r.annual, 0);
  const salaryMonthly = salaryAnnual / 12;
  const overheadLow = salaryAnnual * s(set, "overheadLowPct") / 100;
  const overheadHigh = salaryAnnual * s(set, "overheadHighPct") / 100;
  const peopleLow = salaryAnnual + overheadLow;
  const peopleHigh = salaryAnnual + overheadHigh;
  const otherOpex = mid(s(set, "otherOpexLow"), s(set, "otherOpexHigh"));
  const setup = mid(s(set, "setupLow"), s(set, "setupHigh"));
  return {
    roles: roleRows,
    salaryAnnual, salaryMonthly, overheadPct, overheadLow, overheadHigh,
    peopleLow, peopleHigh, people: salaryAnnual * (1 + overheadPct / 100),
    opexLow: peopleLow + s(set, "otherOpexLow"), opexHigh: peopleHigh + s(set, "otherOpexHigh"),
    otherOpex, setup,
    permanentCount: roleRows.filter((r) => r.permanent).reduce((a, r) => a + r.fte, 0),
    sharedFte: roleRows.filter((r) => !r.permanent).reduce((a, r) => a + r.fte, 0),
    currentDeliveryFte: roleRows.reduce((a, r) => a + r.deliveryFte, 0),
  };
}

export function serviceEconomics(inp: Inputs, feeFactor = 1) {
  const totalMix = inp.services.reduce((a, x) => a + x.mixPct, 0) || 1;
  const rows = inp.services.map((x) => ({ ...x, feeMid: mid(x.feeLow, x.feeHigh) * feeFactor, weight: x.mixPct / totalMix }));
  const avgDeal = rows.reduce((a, x) => a + x.feeMid * x.weight, 0);
  const avgWeeks = rows.reduce((a, x) => a + x.durationWeeks * x.weight, 0);
  return { rows, avgDeal, avgWeeks };
}

export interface YearResult {
  year: number;
  revenue: number;
  engagements: number;
  proposalsNeeded: number;
  pipelineNeeded: number;
  ownDelivered: number;
  capacityPerFte: number;
  requiredDeliveryFte: number;
  currentCapacity: number;
  newHires: number; // cumulative additional consultants in place this year
  hiresThisYear: number;
  supportHires: number; // added managers / BD / PMO to support a larger team
  headcount: number; // core FTE + new hires
  costCorePeople: number;
  costNewHires: number;
  costSupport: number;
  costCorporate: number;
  costSubcontract: number;
  costOtherFixed: number;
  costVariable: number;
  costSetup: number;
  totalCost: number;
  operatingProfit: number;
  margin: number;
  cumulativeProfit: number;
  receivables: number;
  cashFlow: number;
  cumulativeCash: number;
  breakEvenRevenue: number;
  breakEvenEngagements: number;
  impliedSamShare: number;
}

export function project(inp: Inputs, scenario: Scenario) {
  const set = inp.settings;
  const cb = costBasis(inp);
  const svc = serviceEconomics(inp, scenario.feeFactor);
  const util = scenario.utilization / 100;
  const capacityPerFte = s(set, "workingDays") * util * s(set, "dayRate");
  const subPct = s(set, "subcontractPct") / 100;
  const subCost = s(set, "subcontractCostPct") / 100;
  const varPct = s(set, "variableOpexPct") / 100;
  const esc = s(set, "salaryEscalationPct") / 100;
  const overhead = cb.overheadPct / 100;
  const hireAnnual = s(set, "newHireMonthly") * 12 * (1 + overhead);
  const tolerance = s(set, "hiringTolerance");
  const supportRatio = s(set, "supportRatio");
  const supportAnnual = s(set, "supportMonthly") * 12 * (1 + overhead);
  const corpPct = s(set, "corporateAllocationPct") / 100;
  const dso = s(set, "dsoDays");
  const winRate = Math.max(scenario.winRate, 0.1) / 100;
  const sam = market(inp).sam;
  const years = [...inp.years].sort((a, b) => a.year - b.year);
  const firstYear = years[0]?.year ?? 2027;

  let hires = 0;
  let cumProfit = 0;
  let cumCash = 0;
  let prevRecv = 0;
  const rows: YearResult[] = years.map((y, i) => {
    const escF = Math.pow(1 + esc, y.year - firstYear);
    const revenue = y.revenueTarget * scenario.revenueFactor;
    const ownDelivered = revenue * (1 - subPct);
    const requiredDeliveryFte = capacityPerFte > 0 ? ownDelivered / capacityPerFte : 0;
    const gap = requiredDeliveryFte - cb.currentDeliveryFte;
    const needed = gap > tolerance ? Math.ceil(gap - tolerance) : 0;
    const before = hires;
    hires = Math.max(hires, needed); // never fire in a later year
    const supportHires = supportRatio > 0 ? Math.floor(hires / supportRatio) : 0;
    const costCorePeople = cb.people * escF;
    const costNewHires = hires * hireAnnual * escF;
    const costSupport = supportHires * supportAnnual * escF;
    const costCorporate = revenue * corpPct;
    const costSubcontract = revenue * subPct * subCost;
    const costOtherFixed = cb.otherOpex * escF;
    const costVariable = revenue * varPct;
    const costSetup = i === 0 ? cb.setup : 0;
    const totalCost = costCorePeople + costNewHires + costSupport + costCorporate + costSubcontract + costOtherFixed + costVariable + costSetup;
    const operatingProfit = revenue - totalCost;
    cumProfit += operatingProfit;
    const receivables = revenue * dso / 365;
    const cashFlow = operatingProfit - (receivables - prevRecv);
    prevRecv = receivables;
    cumCash += cashFlow;
    const fixed = costCorePeople + costNewHires + costSupport + costOtherFixed + costSetup;
    const varRatio = subPct * subCost + varPct + corpPct;
    const breakEvenRevenue = varRatio < 1 ? fixed / (1 - varRatio) : Infinity;
    const engagements = svc.avgDeal > 0 ? revenue / svc.avgDeal : 0;
    return {
      year: y.year, revenue, engagements,
      proposalsNeeded: engagements / winRate,
      pipelineNeeded: revenue / winRate,
      ownDelivered, capacityPerFte, requiredDeliveryFte,
      currentCapacity: cb.currentDeliveryFte * capacityPerFte / (1 - subPct || 1),
      newHires: hires, hiresThisYear: hires - before, supportHires,
      headcount: cb.permanentCount + cb.sharedFte + hires + supportHires,
      costCorePeople, costNewHires, costSupport, costCorporate, costSubcontract, costOtherFixed, costVariable, costSetup,
      totalCost, operatingProfit, margin: revenue > 0 ? operatingProfit / revenue : 0,
      cumulativeProfit: cumProfit, receivables, cashFlow, cumulativeCash: cumCash,
      breakEvenRevenue, breakEvenEngagements: svc.avgDeal > 0 ? breakEvenRevenue / svc.avgDeal : 0,
      impliedSamShare: sam > 0 ? revenue / sam : 0,
    };
  });

  const totalRevenue = rows.reduce((a, r) => a + r.revenue, 0);
  const totalProfit = rows.reduce((a, r) => a + r.operatingProfit, 0);
  const minCum = Math.min(0, ...rows.map((r) => r.cumulativeCash));
  const peakFunding = -minCum;
  const totalCost = rows.reduce((a, r) => a + r.totalCost, 0);
  const paybackRow = rows.find((r, i) => r.cumulativeCash >= 0 && rows.slice(0, i + 1).some((p) => p.cumulativeCash < 0));
  const neverNegative = rows.every((r) => r.cumulativeCash >= 0);
  const firstProfitRow = rows.find((r) => r.operatingProfit > 0);
  return {
    scenario, rows, avgDeal: svc.avgDeal, capacityPerFte,
    totals: {
      revenue: totalRevenue,
      profit: totalProfit,
      margin: totalRevenue > 0 ? totalProfit / totalRevenue : 0,
      peakFunding,
      cost: totalCost,
      roi: totalCost > 0 ? totalProfit / totalCost : 0,
      paybackYear: neverNegative ? firstYear : paybackRow ? paybackRow.year : null,
      firstProfitYear: firstProfitRow ? firstProfitRow.year : null,
      hires2030: rows.at(-1)?.newHires ?? 0,
      support2030: rows.at(-1)?.supportHires ?? 0,
      engagements: rows.reduce((a, r) => a + r.engagements, 0),
    },
  };
}

export type Projection = ReturnType<typeof project>;

/** Total cost as a function of revenue in one year (includes step hiring). Used for the break-even chart. */
export function costCurve(inp: Inputs, scenario: Scenario, yearIndex = 0, points = 25) {
  const base = project(inp, scenario);
  const year = base.rows[yearIndex];
  if (!year) return { points: [], breakEven: 0 };
  const plan = [...inp.years].sort((a, b) => a.year - b.year)[yearIndex];
  const maxRev = Math.max(year.revenue, plan.revenueTarget) * 1.6;
  const out: { revenue: number; cost: number }[] = [];
  let breakEven = 0;
  for (let i = 0; i <= points; i++) {
    const rev = (maxRev * i) / points;
    const factor = plan.revenueTarget > 0 ? rev / plan.revenueTarget : 0;
    const sc = { ...scenario, revenueFactor: factor };
    const yr = project(inp, sc).rows[yearIndex];
    out.push({ revenue: rev, cost: yr.totalCost });
    if (!breakEven && yr.operatingProfit >= 0 && rev > 0) breakEven = rev;
  }
  // refine break-even with bisection
  if (breakEven) {
    let lo = Math.max(0, breakEven - maxRev / points), hi = breakEven;
    for (let k = 0; k < 30; k++) {
      const m = (lo + hi) / 2;
      const yr = project(inp, { ...scenario, revenueFactor: m / plan.revenueTarget }).rows[yearIndex];
      if (yr.operatingProfit >= 0) hi = m; else lo = m;
    }
    breakEven = hi;
  }
  return { points: out, breakEven };
}

export function funnel(inp: Inputs, scenario: Scenario) {
  const set = inp.settings;
  const customers = s(set, "existingCustomers");
  const qualified = customers * s(set, "qualifiedPct") / 100;
  const opportunities = qualified * s(set, "opportunityPct") / 100;
  const proposals = opportunities * s(set, "proposalPct") / 100;
  const wins = proposals * scenario.winRate / 100;
  const p = project(inp, scenario);
  const first = p.rows[0];
  const needed = first ? first.engagements : 0;
  const gap = Math.max(0, needed - wins);
  return {
    stages: [
      { stage: "Existing customers", value: customers },
      { stage: "Qualified for AI advisory", value: qualified },
      { stage: "Opportunities", value: opportunities },
      { stage: "Proposals", value: proposals },
      { stage: "Won engagements", value: wins },
    ],
    wins, needed, gap,
    newLogoProposals: scenario.winRate > 0 ? gap / (scenario.winRate / 100) : 0,
    winsRevenue: wins * p.avgDeal,
    year: first?.year ?? 2027,
  };
}
