import type { ScenarioAnswer, VisitorResult } from '../types';

export interface BadgeDef {
  id: string;
  name: string;
  description: string;
  icon: 'shield' | 'eye' | 'target' | 'search' | 'zap' | 'award' | 'check';
  color: string;
  earned: (r: VisitorResult, answers: ScenarioAnswer[]) => boolean;
}

export const BADGES: BadgeDef[] = [
  { id: 'cyber-detective', name: 'Cyber Detective', description: 'Completed a full CLICKWISE challenge.', icon: 'award', color: '#22d3ee', earned: (r) => r.completed > 0 },
  { id: 'perfect', name: 'Perfect Defender', description: '100% accuracy — every decision correct.', icon: 'target', color: '#facc15', earned: (r) => r.completed >= 3 && r.accuracy === 100 },
  { id: 'phish-hunter', name: 'Phish Hunter', description: 'Reported every scam message.', icon: 'shield', color: '#ef4444', earned: (r) => r.answers.some((a) => a.isPhishing) && r.answers.filter((a) => a.isPhishing).every((a) => a.correct) },
  { id: 'trust-verify', name: 'Trust but Verify', description: 'Correctly trusted every genuine message.', icon: 'check', color: '#10b981', earned: (r) => r.answers.some((a) => !a.isPhishing) && r.answers.filter((a) => !a.isPhishing).every((a) => a.correct) },
  { id: 'eagle-eye', name: 'Eagle Eye', description: 'Spotted 8 or more warning signs.', icon: 'eye', color: '#a78bfa', earned: (r) => r.warningSignsFound >= 8 },
  { id: 'investigator', name: 'Careful Investigator', description: 'Investigated at least 3 messages before deciding.', icon: 'search', color: '#4d8dff', earned: (_r, a) => a.filter((x) => x.investigated).length >= 3 },
  { id: 'quick-thinker', name: 'Quick Thinker', description: 'Finished in under 2 minutes with 80%+ accuracy.', icon: 'zap', color: '#fb923c', earned: (r) => r.durationMs < 120000 && r.accuracy >= 80 && r.completed >= 4 },
];

export const getBadge = (id: string) => BADGES.find((b) => b.id === id);
