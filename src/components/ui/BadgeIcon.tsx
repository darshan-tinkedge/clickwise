import { Award, CheckCircle2, Eye, Search, Shield, Target, Zap } from 'lucide-react';
import type { BadgeDef } from '../../data/badges';

const ICONS = { shield: Shield, eye: Eye, target: Target, search: Search, zap: Zap, award: Award, check: CheckCircle2 };

export function BadgeIcon({ badge, size = 56, earned = true }: { badge: BadgeDef; size?: number; earned?: boolean }) {
  const Icon = ICONS[badge.icon];
  return (
    <div
      className="relative grid shrink-0 place-items-center rounded-2xl border"
      style={{
        width: size,
        height: size,
        background: earned ? `radial-gradient(circle at 30% 20%, ${badge.color}55, ${badge.color}10)` : 'rgba(255,255,255,0.03)',
        borderColor: earned ? `${badge.color}88` : 'rgba(255,255,255,0.08)',
        boxShadow: earned ? `0 0 24px -6px ${badge.color}` : 'none',
        color: earned ? badge.color : '#475569',
      }}
      title={badge.name}
    >
      <Icon size={size * 0.48} />
    </div>
  );
}
