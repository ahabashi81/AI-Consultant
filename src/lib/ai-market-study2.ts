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
    id: "gvr", publisher: "Grand View Research", report: "Saudi Arabia AI Market Size, Share & Trends (2026–2033)",
    scope: "Broad AI incl. infrastructure & hardware", scopeNote: "Widest definition of the AI market",
    color: "#E07B39",
    points: [{ year: 2025, usdM: 9263.9, published: true }, { year: 2026, usdM: 13271.7, published: true }, { year: 2033, usdM: 102801.7, published: true }],
    cagr: 34.0, cagrPeriod: "2026–2033", published: "Mar 2026",
    url: "https://www.grandviewresearch.com/industry-analysis/saudi-arabia-artificial-intelligence-market-report", site: "grandviewresearch.com", kind: "market",
  },
  {
    id: "gov", publisher: "MarketsandMarkets", report: "Saudi Arabia AI Governance Market (2024–2029), TC 7355 SAU",
    scope: "AI governance (niche)", scopeNote: "Tools and services to govern AI: closest to our advisory offer",
    color: "#2E9E6F",
    points: [{ year: 2024, usdM: 9.84, published: true }, { year: 2029, usdM: 67.71, published: true }],
    cagr: 47.1, cagrPeriod: "2024–2029", published: "Aug 2026",
    url: "https://www.marketsandmarkets.com/Market-Reports/geography/ai-governance-market/saudi-arabia", site: "marketsandmarkets.com", kind: "niche",
  },
];

// Grand View Research segment leaders (2025 shares), as published.
export const gvrSegments = [
  { dimension: "Component", leader: "Services", share: 36.9, note: "Services also expected to grow fastest" },
  { dimension: "Technology", leader: "Deep learning", share: 25.5, note: "Machine vision expected to grow fastest" },
  { dimension: "Function", leader: "Operations", share: 20.3, note: "Sales & marketing expected to grow fastest" },
  { dimension: "End use", leader: "Healthcare", share: 17.3, note: "Automotive & transportation fastest (36.6% CAGR)" },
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
