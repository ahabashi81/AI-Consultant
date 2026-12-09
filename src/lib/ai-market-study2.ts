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
export const targetEntities = [
  { name: "Large private enterprises", detail: "TASI-listed & tier-1 family groups", count: 340, source: "Saudi Exchange / MC" },
  { name: "Government", detail: "Ministries, authorities & funds", count: 160, source: "DGA / my.gov.sa" },
  { name: "Semi-government", detail: "PIF portfolio & giga-projects", count: 100, source: "PIF Annual Report" },
  { name: "Banking & financial", detail: "Banks, insurance & financial institutions", count: 65, source: "SAMA / IA" },
  { name: "Telecom & major cloud/IT", detail: "Operators and large providers", count: 40, source: "CST" },
];
