// English labels for the Arabic sector and priority values in the entities directory.
const SECTORS: Record<string, string> = {
  "1": "Government",
  "2": "Semi-government & Vision 2030 projects",
  "3": "Banking & financial",
  "4": "Telecom & technology",
  "5": "Large private sector",
};
export const sectorEn = (s: string) => SECTORS[s.trim().match(/^(\d+)\./)?.[1] ?? ""] ?? s;

export function priorityEn(p: string) {
  const tier = p.match(/Tier\s*\d/i)?.[0] ?? "";
  const level = p.includes("جداً") ? "Very high" : p.includes("متوسطة") ? "Medium–high" : p.includes("مرتفعة") ? "High" : p.replace(/\(.*\)/, "").trim();
  return tier ? `${level} (${tier})` : level;
}
