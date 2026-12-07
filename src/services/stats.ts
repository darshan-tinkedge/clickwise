import type { AnalysisRecord, IndicatorId, VisitorResult } from '../types';
import { ALL_SCENARIOS } from '../data/scenarios';
import { DEFAULT_ENGINE_CONFIG } from './detection-engine/config';

export interface Aggregates {
  visitors: number;
  challengesCompleted: number;
  threatsIdentified: number; // scams correctly reported in challenges
  genuineIdentified: number; // genuine correctly trusted
  avgScore: number;
  avgAccuracy: number;
  totalDecisions: number;
  analysed: number;
  analysedPhishing: number;
  analysedSuspicious: number;
  analysedLow: number;
  indicatorCounts: { id: IndicatorId; name: string; count: number }[];
  scoreBuckets: { label: string; value: number }[];
  accuracyBuckets: { label: string; value: number }[];
  perScenario: { id: string; title: string; attempts: number; correctRate: number; isPhishing: boolean }[];
  badgeCounts: Record<string, number>;
}

export function computeAggregates(results: VisitorResult[], analyses: AnalysisRecord[]): Aggregates {
  const answers = results.flatMap((r) => r.answers);
  const threatsIdentified = answers.filter((a) => a.isPhishing && a.correct).length;
  const genuineIdentified = answers.filter((a) => !a.isPhishing && a.correct).length;
  const avg = (xs: number[]) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : 0);

  const counts = new Map<IndicatorId, number>();
  analyses.forEach((a) => a.indicatorIds.forEach((id) => counts.set(id, (counts.get(id) ?? 0) + 1)));
  const indicatorCounts = [...counts.entries()]
    .map(([id, count]) => ({ id, name: DEFAULT_ENGINE_CONFIG.indicators[id]?.name ?? id, count }))
    .sort((a, b) => b.count - a.count);

  const scoreRanges = [
    [0, 49, '0–49'],
    [50, 99, '50–99'],
    [100, 149, '100–149'],
    [150, 199, '150–199'],
    [200, Infinity, '200+'],
  ] as const;
  const scoreBuckets = scoreRanges.map(([lo, hi, label]) => ({ label, value: results.filter((r) => r.score >= lo && r.score <= hi).length }));
  const accRanges = [
    [0, 49, 'Below 50%'],
    [50, 79, '50–79%'],
    [80, 99, '80–99%'],
    [100, 100, '100%'],
  ] as const;
  const accuracyBuckets = accRanges.map(([lo, hi, label]) => ({ label, value: results.filter((r) => r.accuracy >= lo && r.accuracy <= hi).length }));

  const perScenario = ALL_SCENARIOS.map((s) => {
    const att = answers.filter((a) => a.scenarioId === s.id);
    return { id: s.id, title: s.title, attempts: att.length, correctRate: att.length ? Math.round((att.filter((a) => a.correct).length / att.length) * 100) : 0, isPhishing: s.isPhishing };
  }).filter((s) => s.attempts > 0);

  const badgeCounts: Record<string, number> = {};
  results.forEach((r) => r.badges.forEach((b) => (badgeCounts[b] = (badgeCounts[b] ?? 0) + 1)));

  return {
    visitors: new Set(results.map((r) => r.nickname.toLowerCase())).size,
    challengesCompleted: results.length,
    threatsIdentified,
    genuineIdentified,
    avgScore: avg(results.map((r) => r.score)),
    avgAccuracy: avg(results.map((r) => r.accuracy)),
    totalDecisions: answers.length,
    analysed: analyses.length,
    analysedPhishing: analyses.filter((a) => a.category === 'phishing').length,
    analysedSuspicious: analyses.filter((a) => a.category === 'suspicious').length,
    analysedLow: analyses.filter((a) => a.category === 'low').length,
    indicatorCounts,
    scoreBuckets,
    accuracyBuckets,
    perScenario,
    badgeCounts,
  };
}
