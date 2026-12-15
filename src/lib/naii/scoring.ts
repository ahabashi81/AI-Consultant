// NAII scoring, copied from the NAII-Enablement site (src/lib/scoring.ts) and adapted to a static framework.
// Source of every question, level description and evidence: the annex of SDAIA's NAII document (May 2025, SDAIA-P123).
import data from "./framework.json";

export const MAX_SCORE = 5; // each annex question is answered with a level from 0 to 5
export const EVIDENCE_FROM = 1; // evidence is required from level 1 upwards
export const SOURCE: string = data.source;

export type Level = { level: number; name: string; minPct: number; maxPct: number; color: string; description: string | null; goal: string | null };
export type QLevel = { level: number; description: string; evidence: string };
export type FQuestion = { code: string; text: string; page: number; levels: QLevel[] };
export type FDomain = { code: string; name: string; description: string; questions: FQuestion[] };
export type FAxis = { name: string; domains: FDomain[] };
export type FPillar = { name: string; axes: FAxis[] };

export const levels: Level[] = data.levels;

export const framework: FPillar[] = (() => {
  const pillars: FPillar[] = [];
  for (const d of data.domains) {
    let p = pillars.find((x) => x.name === d.pillar);
    if (!p) pillars.push((p = { name: d.pillar, axes: [] }));
    let a = p.axes.find((x) => x.name === d.axis);
    if (!a) p.axes.push((a = { name: d.axis, domains: [] }));
    a.domains.push({ code: d.code, name: d.name, description: d.description, questions: data.questions.filter((q) => q.domain === d.code) });
  }
  return pillars;
})();

export type Answer = { score: number | null; currentState: string; owner: string; evidence: string; updatedAt?: string };
export type AnswerMap = Map<string, Answer>;
export const evidenceList = (a?: Answer) => (a?.evidence ?? "").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);

export type QRes = { code: string; text: string; score: number | null; evidenceCount: number; levels: QLevel[]; owner: string; currentState: string };
export type DRes = { code: string; name: string; pct: number | null; answered: number; total: number; evidenceGaps: number; questions: QRes[]; axis: string; pillar: string };
export type ARes = { name: string; pct: number | null; domains: DRes[]; pillar: string };
export type PRes = { name: string; pct: number | null; axes: ARes[] };
export type Result = { overall: number | null; pillars: PRes[]; axes: ARes[]; domains: DRes[]; answered: number; total: number; evidenceGaps: number; evidenceCount: number };

// Equal weights at every level (the NAII document publishes none); unanswered questions are left out of the average.
const avg = (xs: (number | null)[]) => {
  const v = xs.filter((x): x is number => x !== null);
  return v.length ? v.reduce((s, x) => s + x, 0) / v.length : null;
};

export function levelOf(pct: number | null) {
  if (pct === null) return null;
  return [...levels].reverse().find((l) => pct >= l.minPct) ?? levels[0];
}

export function compute(answers: AnswerMap): Result {
  const pillars: PRes[] = framework.map((P) => {
    const axes: ARes[] = P.axes.map((A) => {
      const domains: DRes[] = A.domains.map((D) => {
        const questions: QRes[] = D.questions.map((q) => {
          const a = answers.get(q.code);
          return { code: q.code, text: q.text, levels: q.levels, score: a?.score ?? null, evidenceCount: evidenceList(a).length, owner: a?.owner ?? "", currentState: a?.currentState ?? "" };
        });
        return {
          code: D.code, name: D.name, axis: A.name, pillar: P.name, questions,
          pct: avg(questions.map((q) => (q.score === null ? null : (q.score / MAX_SCORE) * 100))),
          answered: questions.filter((q) => q.score !== null).length, total: questions.length,
          evidenceGaps: questions.filter((q) => q.score !== null && q.score >= EVIDENCE_FROM && q.evidenceCount === 0).length,
        };
      });
      return { name: A.name, pillar: P.name, domains, pct: avg(domains.map((d) => d.pct)) };
    });
    return { name: P.name, axes, pct: avg(axes.map((a) => a.pct)) };
  });
  const axes = pillars.flatMap((p) => p.axes);
  const domains = axes.flatMap((a) => a.domains);
  const qs = domains.flatMap((d) => d.questions);
  return {
    overall: avg(pillars.map((p) => p.pct)), pillars, axes, domains,
    answered: qs.filter((q) => q.score !== null).length, total: qs.length,
    evidenceGaps: domains.reduce((s, d) => s + d.evidenceGaps, 0),
    evidenceCount: qs.reduce((s, q) => s + q.evidenceCount, 0),
  };
}

export const fmt = (n: number | null | undefined, d = 1) => (n === null || n === undefined ? "—" : n.toFixed(d));
