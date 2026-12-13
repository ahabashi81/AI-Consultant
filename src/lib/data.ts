import { all } from "./db";
import type { Inputs, Scenario, Segment, Role, Service, YearPlan } from "./model";

export interface SettingRow { key: string; value: number; label: string; group: string; unit: string; note: string; sort: number }
export interface RiskRow { id: number; title: string; category: string; likelihood: number; impact: number; mitigation: string; owner: string }
export interface KpiRow { id: number; name: string; unit: string; gate1: number; gate2: number; gate3: number; gate4: number; note: string }
export interface CompetitorRow { id: number; name: string; type: string; strengths: string; weaknesses: string; priceLevel: number; aiDelivery: number; localPresence: number; isNabeh: boolean }

export const loadSettings = () => all<SettingRow>("setting");

export async function loadInputs(): Promise<Inputs> {
  return {
    settings: Object.fromEntries(loadSettings().map((x) => [x.key, x.value])),
    segments: all<Segment>("segment"),
    roles: all<Role>("role"),
    services: all<Service>("service"),
    years: all<YearPlan>("yearPlan"),
    scenarios: all<Scenario>("scenario"),
  };
}

export function pickScenario(inp: Inputs, key?: string | string[]): Scenario {
  const k = Array.isArray(key) ? key[0] : key;
  return inp.scenarios.find((x) => x.key === k) ?? inp.scenarios.find((x) => x.key === "base") ?? inp.scenarios[0];
}

export const loadRisks = async () => all<RiskRow>("risk");
export const loadKpis = async () => all<KpiRow>("kpi");
export const loadCompetitors = async () => all<CompetitorRow>("competitor");

export interface OfferingRow { id: number; name: string; summary: string; scope: string; targetClients: string }
export const loadOfferings = async () => all<OfferingRow>("offering");

export interface EntityStatRow { id: number; sector: string; subcategory: string; minCount: number; maxCount: number; source: string; url: string; included: boolean }
export interface SamCoreRow { id: number; sector: string; minCount: number; maxCount: number; sources: string }
export interface EntityRow { id: number; sector: string; name: string; classification: string; domain: string; useCases: string; priority: string; website: string; included: boolean; source: string; sourceUrl: string }
export const loadEntityStats = async (all_ = false) => all<EntityStatRow>("entityStat").filter((r) => all_ || r.included);
export const loadSamCore = async () => all<SamCoreRow>("samCore");
export const loadEntities = async (all_ = false) => all<EntityRow>("entity").filter((r) => all_ || r.included);

export interface SectorSpendRow { id: number; sector: string; spendPerAccount: number; rationale: string }
export const loadSectorSpend = async () => all<SectorSpendRow>("sectorSpend");
