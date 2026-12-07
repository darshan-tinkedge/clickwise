import type { Scenario } from '../../types';
import { phishingScenarios } from './phishing';
import { genuineScenarios } from './genuine';

export const ALL_SCENARIOS: Scenario[] = [...phishingScenarios, ...genuineScenarios];

export const getScenario = (id: string): Scenario | undefined => ALL_SCENARIOS.find((s) => s.id === id);

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Pick a balanced random set of scenarios for one visitor:
 * roughly two-thirds phishing and one-third genuine, mixed difficulty,
 * and always starting with an easier one.
 */
export function pickScenarios(count: number): string[] {
  const n = Math.max(3, Math.min(count, ALL_SCENARIOS.length));
  const genuineCount = Math.min(genuineScenarios.length, Math.max(1, Math.round(n / 3)));
  const phishCount = Math.min(phishingScenarios.length, n - genuineCount);
  const chosen = [...shuffle(phishingScenarios).slice(0, phishCount), ...shuffle(genuineScenarios).slice(0, genuineCount)];
  const order = { easy: 0, medium: 1, hard: 2 } as const;
  // Shuffle, then lightly sort so difficulty generally rises, keeping variety.
  const mixed = shuffle(chosen).sort((a, b) => order[a.difficulty] - order[b.difficulty] + (Math.random() - 0.5) * 1.6);
  return mixed.map((s) => s.id);
}
