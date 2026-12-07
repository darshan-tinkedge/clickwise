import { animate, motion, useMotionValue, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';
import type { RiskCategory } from '../../types';

export const RISK_COLORS: Record<RiskCategory, string> = {
  low: '#10b981',
  suspicious: '#facc15',
  phishing: '#ef4444',
  inconclusive: '#64748b',
};

export function riskColorFor(score: number, thresholds: { suspicious: number; phishing: number }) {
  if (score >= thresholds.phishing) return RISK_COLORS.phishing;
  if (score >= thresholds.suspicious) return RISK_COLORS.suspicious;
  return RISK_COLORS.low;
}

/** Animated circular gauge (0–100). */
export function RiskGauge({ score, category, label, size = 220 }: { score: number; category: RiskCategory; label: string; size?: number }) {
  const stroke = 16;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const arc = 0.75; // 270° gauge
  const color = RISK_COLORS[category];
  const mv = useMotionValue(0);
  const dash = useTransform(mv, (v) => `${(v / 100) * c * arc} ${c}`);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const ctrl = animate(mv, score, { duration: 1.2, ease: 'easeOut', onUpdate: (v) => setDisplay(Math.round(v)) });
    return () => ctrl.stop();
  }, [score, mv]);

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(135deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={stroke} strokeDasharray={`${c * arc} ${c}`} strokeLinecap="round" />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          style={{ strokeDasharray: dash, filter: `drop-shadow(0 0 10px ${color}aa)` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="font-display text-6xl font-bold" style={{ color }}>
          {category === 'inconclusive' ? '—' : display}
        </div>
        <div className="text-sm text-slate-400">{category === 'inconclusive' ? 'no score' : 'out of 100'}</div>
        <div className="mt-2 rounded-full px-3 py-1 text-xs font-bold tracking-wider" style={{ background: `${color}22`, color, border: `1px solid ${color}55` }}>
          {label}
        </div>
      </div>
    </div>
  );
}
