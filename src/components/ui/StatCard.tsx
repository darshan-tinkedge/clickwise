import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

export function StatCard({ label, value, icon, accent = '#22d3ee', hint }: { label: string; value: ReactNode; icon: ReactNode; accent?: string; hint?: ReactNode }) {
  return (
    <motion.div className="panel relative overflow-hidden p-5" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-20 blur-2xl" style={{ background: accent }} />
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-400">{label}</span>
        <span className="grid h-9 w-9 place-items-center rounded-lg" style={{ background: `${accent}1f`, color: accent }}>
          {icon}
        </span>
      </div>
      <div className="mt-3 font-display text-3xl font-bold text-white">{value}</div>
      {hint && <div className="mt-1 text-xs text-slate-500">{hint}</div>}
    </motion.div>
  );
}
