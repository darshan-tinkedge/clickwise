import type { ReactNode } from 'react';
import { cx } from '../../utils/format';

type Tone = 'cyan' | 'blue' | 'green' | 'yellow' | 'red' | 'slate' | 'purple';
const tones: Record<Tone, string> = {
  cyan: 'bg-cyber-400/10 text-cyber-300 border-cyber-400/30',
  blue: 'bg-electric-500/10 text-electric-400 border-electric-500/30',
  green: 'bg-safe-500/10 text-safe-400 border-safe-500/30',
  yellow: 'bg-warn-400/10 text-warn-400 border-warn-400/30',
  red: 'bg-danger-500/10 text-danger-400 border-danger-500/30',
  slate: 'bg-white/5 text-slate-300 border-white/10',
  purple: 'bg-violet-500/10 text-violet-300 border-violet-500/30',
};

export function Pill({ tone = 'slate', children, className, icon }: { tone?: Tone; children: ReactNode; className?: string; icon?: ReactNode }) {
  return (
    <span className={cx('inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold', tones[tone], className)}>
      {icon}
      {children}
    </span>
  );
}

export function DemoTag() {
  return <Pill tone="purple">DEMO DATA</Pill>;
}
