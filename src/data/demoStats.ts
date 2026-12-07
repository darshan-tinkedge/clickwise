/**
 * DEMONSTRATION DATA — clearly labelled as "DEMO DATA" wherever shown.
 * Used only when the presenter switches on "Show demo data", so charts can be
 * explained before real visitors have played. Never mixed with real results.
 */
import type { AnalysisRecord, IndicatorId, VisitorResult } from '../types';
import { ALL_SCENARIOS } from './scenarios';

// Deterministic pseudo-random generator so demo numbers are stable.
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const NAMES = ['DemoFalcon', 'DemoOwl', 'DemoTiger', 'DemoHawk', 'DemoLynx', 'DemoComet', 'DemoShield', 'DemoPanther', 'DemoNova', 'DemoBolt', 'DemoOrbit', 'DemoPixel'];

export function demoResults(): VisitorResult[] {
  const r = rng(42);
  return NAMES.map((nickname, i) => {
    const picks = [...ALL_SCENARIOS].sort(() => r() - 0.5).slice(0, 6);
    const answers = picks.map((s) => ({ scenarioId: s.id, isPhishing: s.isPhishing, correct: r() < 0.72 }));
    const correct = answers.filter((a) => a.correct).length;
    const signs = Math.round(r() * 12);
    const score = correct * 20 + signs * 10 + Math.round(r() * 4) * 10;
    return {
      id: `demo-${i}`,
      nickname,
      score,
      maxScore: 300,
      accuracy: Math.round((correct / 6) * 100),
      correct,
      incorrect: 6 - correct,
      completed: 6,
      warningSignsFound: signs,
      durationMs: 90000 + Math.round(r() * 120000),
      badges: ['cyber-detective', ...(correct === 6 ? ['perfect'] : []), ...(signs >= 8 ? ['eagle-eye'] : [])],
      finishedAt: Date.now() - Math.round(r() * 3600000 * 5),
      answers,
    };
  });
}

export function demoAnalyses(): AnalysisRecord[] {
  const r = rng(7);
  const ids: IndicatorId[] = ['suspicious_url', 'time_pressure', 'credential_request', 'payment_request', 'misleading_domain', 'unknown_sender', 'unrealistic_offer', 'threat_language', 'url_shortener', 'personal_details', 'spelling_irregularities', 'suspicious_attachment'];
  return Array.from({ length: 38 }, (_, i) => {
    const n = 1 + Math.floor(r() * 5);
    const chosen = ids.filter((_, j) => r() < (12 - j) / 16).slice(0, n);
    const score = Math.min(100, chosen.length * 17 + Math.round(r() * 10));
    return { at: Date.now() - i * 600000, inputType: (['sms', 'email', 'url', 'whatsapp'] as const)[i % 4], score, category: score >= 60 ? 'phishing' : score >= 30 ? 'suspicious' : 'low', indicatorIds: chosen };
  });
}
