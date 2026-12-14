import "server-only";
import { all } from "./db";
import { loadSettings, type EntityRow } from "./data";
import { benchmarkSources, packages as pkgDefaults, targetEntities, swot as swotDefaults, SAR_PER_USD, type BenchmarkSource, type Package, type TeamRole, type SwotItem } from "./ai-market-study2";

// Everything on the "AI Consultation Market Study" page that can be edited from Settings.
type MarketRow = { inTam: number | boolean; key: string; scope: string; startYear: number; startUsdM: number; endYear: number; endUsdM: number; cagr: number; url: string };
type PackageRow = { name: string; duration: string; sarLowK: number; sarHighK: number; target: string };
type TeamRow = { role: string; allocation: string; monthlySar: number; kind: string };
type SwotRow = { quadrant: string; chip: string; text: string; url: string };

const SECTOR_KEY: Record<string, string> = {
  "1": "Government", "2": "Semi-government", "3": "Banking & financial", "4": "Telecom & major cloud/IT", "5": "Large private enterprises",
};
export const sectorKeyOf = (sector: string) => SECTOR_KEY[sector.trim().charAt(0)] ?? "Large private enterprises";
const kSar = (k: number) => `${k.toLocaleString("en-US", { maximumFractionDigits: 1 })}K`;

export function loadStudy() {
  const st = Object.fromEntries(loadSettings().map((s) => [s.key, s.value]));
  const num = (k: string, d: number) => (Number.isFinite(st[k]) ? st[k] : d);

  const marketRows = all<MarketRow>("s2Market");
  const sources: BenchmarkSource[] = benchmarkSources.map((b) => {
    const r = marketRows.find((m) => m.key === b.id);
    if (!r) return b;
    return {
      ...b, inTam: Boolean(r.inTam), scope: r.scope, cagr: r.cagr, url: r.url || b.url,
      cagrPeriod: `${r.startYear}–${r.endYear}`,
      points: [{ year: r.startYear, usdM: r.startUsdM, published: true }, { year: r.endYear, usdM: r.endUsdM, published: true }],
    };
  });

  const packages: Package[] = all<PackageRow>("s2Package").map((r, i) => {
    const d = pkgDefaults[i % pkgDefaults.length];
    return {
      ...d, name: r.name, short: r.name, duration: r.duration, sarLowK: r.sarLowK, sarHighK: r.sarHighK, target: r.target,
      sar: `SAR ${kSar(r.sarLowK)} – ${kSar(r.sarHighK)}`,
      usd: `≈ $${Math.round(r.sarLowK / SAR_PER_USD)}K – $${Math.round(r.sarHighK / SAR_PER_USD)}K`,
    };
  });

  const team: TeamRole[] = all<TeamRow>("s2Team").map((r) => ({
    role: r.role, allocation: r.allocation, monthlySar: r.monthlySar, kind: r.kind.toLowerCase().startsWith("on") ? "ondemand" : "core",
  }));

  const swotRows = all<SwotRow>("s2Swot");
  const swot = swotDefaults.map((q) => ({
    ...q,
    items: swotRows.filter((r) => r.quadrant.trim().toUpperCase() === q.key).map((r): SwotItem => ({ chip: r.chip, text: r.text, url: r.url || undefined })),
  }));

  const entities = all<EntityRow>("entity").map((e) => ({ ...e, included: Boolean(e.included) }));
  const sectors = targetEntities.map((t) => ({ ...t, count: entities.filter((e) => sectorKeyOf(e.sector) === t.key).length }));
  const named = entities.map((e) => ({
    sector: sectorKeyOf(e.sector), name: e.name, url: e.sourceUrl || (e.website ? `https://${e.website.replace(/^https?:\/\//, "")}` : ""),
    priority: !!e.priority && e.priority !== "Not yet prioritized",
  }));

  return {
    sources, packages, team, swot, sectors, named,
    shareByYear: (y: number) => num(`s2Share${Math.min(2030, Math.max(2027, y))}`, 10),
    consMarket2024: num("s2ConsMarket2024", 4300),
    aiShareSw: num("s2AiShareSw", 13.5),
    tamGrowth: num("s2TamGrowth", 11.95),
    consGrowth: (y: number) => (y === 2025 ? num("s2ConsGrowth2025", 13) : y === 2026 ? num("s2ConsGrowth2026", 13) : num("s2ConsGrowthLater", 8)),
    samEntities: num("s2SamEntities", 488),
    buyRate: { 2027: num("s2BuyRate2027", 40), 2030: num("s2BuyRate2030", 60) } as Record<number, number>,
    engPerBuyer: { 2027: num("s2EngPerBuyer2027", 1.5), 2030: num("s2EngPerBuyer2030", 2) } as Record<number, number>,
    marketPriceK: { 2027: num("s2MarketPrice2027", 250), 2030: num("s2MarketPrice2030", 275) } as Record<number, number>,
    ourPriceK: num("s2OurPriceK", 250),
    som27Deals: num("s2Som27Deals", 14),
    som30Deals: num("s2Som30Deals", 45),
    clients: num("s2ExistingClients", 210),
    util: num("s2OnDemandUtil", 25) / 100,
  };
}
