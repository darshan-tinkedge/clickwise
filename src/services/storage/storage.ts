/**
 * LOCAL STORAGE SERVICE
 * All data stays in this browser (localStorage). Nothing is ever sent anywhere.
 * Pasted analyser text is NEVER stored — only anonymous scores/indicator ids.
 */
import type { ActiveChallenge, ActivityItem, AnalysisRecord, AppSettings, EngineConfig, VisitorResult } from '../../types';
import { normaliseConfig } from '../detection-engine/config';

const PREFIX = 'clickwise.v1.';
export const KEYS = {
  results: PREFIX + 'results',
  analyses: PREFIX + 'analyses',
  settings: PREFIX + 'settings',
  engine: PREFIX + 'engineConfig',
  active: PREFIX + 'activeChallenge',
  activity: PREFIX + 'activity',
  counters: PREFIX + 'counters',
} as const;

export const CHANGE_EVENT = 'clickwise:data-changed';

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or disabled — app keeps working in memory */
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: key }));
}

function remove(key: string) {
  try {
    localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: key }));
}

// ------------------------------- settings -----------------------------------

export const DEFAULT_SETTINGS: AppSettings = {
  exhibitionMode: false,
  inactivitySeconds: 90,
  scenariosPerVisitor: 6,
  questionTimeLimit: 0,
  showTimer: true,
  soundEnabled: false,
};

export const getSettings = (): AppSettings => ({ ...DEFAULT_SETTINGS, ...read<Partial<AppSettings>>(KEYS.settings, {}) });
export const saveSettings = (s: AppSettings) => write(KEYS.settings, s);

export const getEngineConfig = (): EngineConfig => normaliseConfig(read<Partial<EngineConfig> | null>(KEYS.engine, null));
export const saveEngineConfig = (c: EngineConfig) => write(KEYS.engine, c);
export const resetEngineConfig = () => remove(KEYS.engine);

// ------------------------------- results ------------------------------------

export const getResults = (): VisitorResult[] => read<VisitorResult[]>(KEYS.results, []);
export function addResult(r: VisitorResult) {
  const all = getResults();
  all.push(r);
  write(KEYS.results, all.slice(-500));
}
export const clearResults = () => remove(KEYS.results);

export function getLeaderboard(limit = 50): VisitorResult[] {
  return [...getResults()]
    .sort((a, b) => b.score - a.score || b.accuracy - a.accuracy || a.durationMs - b.durationMs)
    .slice(0, limit);
}

// ------------------------------- analyses -----------------------------------

export const getAnalyses = (): AnalysisRecord[] => read<AnalysisRecord[]>(KEYS.analyses, []);
export function addAnalysis(r: AnalysisRecord) {
  const all = getAnalyses();
  all.push(r);
  write(KEYS.analyses, all.slice(-1000));
}
export const clearAnalyses = () => remove(KEYS.analyses);

// --------------------------- active challenge -------------------------------

export const getActiveChallenge = (): ActiveChallenge | null => read<ActiveChallenge | null>(KEYS.active, null);
export const saveActiveChallenge = (c: ActiveChallenge) => write(KEYS.active, c);
export const clearActiveChallenge = () => remove(KEYS.active);

// ------------------------------- activity -----------------------------------

export const getActivity = (): ActivityItem[] => read<ActivityItem[]>(KEYS.activity, []);
export function addActivity(item: Omit<ActivityItem, 'at'>) {
  const all = getActivity();
  all.unshift({ ...item, at: Date.now() });
  write(KEYS.activity, all.slice(0, 40));
}

// ------------------------------- counters -----------------------------------

export interface Counters {
  attackDemos: number;
  academyViews: number;
}
export const getCounters = (): Counters => ({ attackDemos: 0, academyViews: 0, ...read<Partial<Counters>>(KEYS.counters, {}) });
export function bumpCounter(k: keyof Counters) {
  const c = getCounters();
  c[k] += 1;
  write(KEYS.counters, c);
}

/** Wipe every CLICKWISE key (factory reset). */
export function clearAllData() {
  Object.values(KEYS).forEach(remove);
}
