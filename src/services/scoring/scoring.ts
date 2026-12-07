/**
 * VISITOR SCORING
 *  Correct phishing identification (Report)        +20
 *  Correct genuine-message identification (Trust)  +20
 *  Each real warning sign flagged while investigating +10
 *  Investigating before a correct decision         +10
 */
import type { ActiveChallenge, Decision, Scenario, ScenarioAnswer, VisitorResult } from '../../types';
import { getScenario } from '../../data/scenarios';
import { BADGES } from '../../data/badges';

export const POINTS = {
  correctPhishing: 20,
  correctGenuine: 20,
  warningSign: 10,
  investigation: 10,
} as const;

export function maxPointsFor(s: Scenario): number {
  const signs = s.hotspots.filter((h) => h.suspicious).length;
  return POINTS.correctPhishing + POINTS.investigation + signs * POINTS.warningSign;
}

export function scoreAnswer(s: Scenario, decision: Decision | 'timeout', investigated: boolean, flagged: string[], timeMs: number): ScenarioAnswer {
  const correct = decision !== 'timeout' && (decision === 'report') === s.isPhishing;
  const breakdown: ScenarioAnswer['breakdown'] = [];
  if (correct) breakdown.push({ label: s.isPhishing ? 'Correctly reported a scam' : 'Correctly trusted a genuine message', points: s.isPhishing ? POINTS.correctPhishing : POINTS.correctGenuine });
  const correctFlags = flagged.filter((id) => s.hotspots.find((h) => h.id === id)?.suspicious);
  if (correctFlags.length) breakdown.push({ label: `${correctFlags.length} warning sign${correctFlags.length > 1 ? 's' : ''} identified`, points: correctFlags.length * POINTS.warningSign });
  if (investigated && correct) breakdown.push({ label: 'Investigated before acting', points: POINTS.investigation });
  const points = breakdown.reduce((a, b) => a + b.points, 0);
  return { scenarioId: s.id, decision, investigated, flagged, correct, points, breakdown, timeMs };
}

export function buildVisitorResult(c: ActiveChallenge): VisitorResult {
  const scenarios = c.scenarioIds.map(getScenario).filter(Boolean) as Scenario[];
  const score = c.answers.reduce((a, b) => a + b.points, 0);
  const maxScore = scenarios.reduce((a, s) => a + maxPointsFor(s), 0);
  const correct = c.answers.filter((a) => a.correct).length;
  const completed = c.answers.length;
  const warningSignsFound = c.answers.reduce((acc, a) => {
    const s = getScenario(a.scenarioId);
    return acc + a.flagged.filter((id) => s?.hotspots.find((h) => h.id === id)?.suspicious).length;
  }, 0);
  const durationMs = c.answers.reduce((a, b) => a + b.timeMs, 0);
  const base: VisitorResult = {
    id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    nickname: c.nickname,
    score,
    maxScore,
    accuracy: completed ? Math.round((correct / completed) * 100) : 0,
    correct,
    incorrect: completed - correct,
    completed,
    warningSignsFound,
    durationMs,
    badges: [],
    finishedAt: Date.now(),
    answers: c.answers.map((a) => ({ scenarioId: a.scenarioId, correct: a.correct, isPhishing: !!getScenario(a.scenarioId)?.isPhishing })),
  };
  base.badges = BADGES.filter((b) => b.earned(base, c.answers)).map((b) => b.id);
  return base;
}

/** Light clean-up of a nickname: letters, numbers, spaces, - and _ only. */
export function sanitiseNickname(raw: string): string {
  return raw.replace(/[^\p{L}\p{N} _-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 18);
}
