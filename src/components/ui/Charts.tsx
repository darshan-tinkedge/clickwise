import { motion } from 'framer-motion';

/** Simple accessible horizontal bar chart. */
export function BarList({ data, color = '#22d3ee', valueSuffix = '', emptyText = 'No data yet' }: { data: { label: string; value: number; color?: string }[]; color?: string; valueSuffix?: string; emptyText?: string }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  if (!data.length) return <p className="py-6 text-center text-sm text-slate-500">{emptyText}</p>;
  return (
    <ul className="space-y-2.5">
      {data.map((d, i) => (
        <li key={d.label}>
          <div className="mb-1 flex justify-between gap-3 text-sm">
            <span className="truncate text-slate-300">{d.label}</span>
            <span className="shrink-0 font-mono font-semibold text-white">
              {d.value}
              {valueSuffix}
            </span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-white/[0.06]">
            <motion.div
              className="h-full rounded-full"
              style={{ background: d.color ?? color, boxShadow: `0 0 12px ${(d.color ?? color)}66` }}
              initial={{ width: 0 }}
              animate={{ width: `${(d.value / max) * 100}%` }}
              transition={{ duration: 0.8, delay: i * 0.05 }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Donut chart with legend. */
export function Donut({ data, size = 160, centerLabel, centerValue }: { data: { label: string; value: number; color: string }[]; size?: number; centerLabel?: string; centerValue?: string }) {
  const total = data.reduce((a, b) => a + b.value, 0);
  const r = size / 2 - 14;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <div className="flex flex-wrap items-center gap-6">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={20} />
          {total > 0 &&
            data.map((d) => {
              const len = (d.value / total) * c;
              const el = (
                <motion.circle
                  key={d.label}
                  cx={size / 2}
                  cy={size / 2}
                  r={r}
                  fill="none"
                  stroke={d.color}
                  strokeWidth={20}
                  strokeDasharray={`${len} ${c - len}`}
                  strokeDashoffset={-offset}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                />
              );
              offset += len;
              return el;
            })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="font-display text-2xl font-bold text-white">{centerValue ?? total}</div>
          {centerLabel && <div className="text-xs text-slate-400">{centerLabel}</div>}
        </div>
      </div>
      <ul className="space-y-1.5 text-sm">
        {data.map((d) => (
          <li key={d.label} className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-sm" style={{ background: d.color }} />
            <span className="text-slate-300">{d.label}</span>
            <span className="font-mono font-semibold text-white">{d.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
