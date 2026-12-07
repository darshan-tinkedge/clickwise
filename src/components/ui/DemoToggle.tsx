import { FlaskConical } from 'lucide-react';
import { cx } from '../../utils/format';

export function DemoToggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!value)}
      className={cx('flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition', value ? 'border-violet-400/50 bg-violet-500/15 text-violet-200' : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-white')}
      aria-pressed={value}
    >
      <FlaskConical size={16} />
      {value ? 'Showing DEMO data' : 'Show demo data'}
      <span className={cx('relative h-5 w-9 rounded-full transition', value ? 'bg-violet-500' : 'bg-white/15')}>
        <span className={cx('absolute top-0.5 h-4 w-4 rounded-full bg-white transition', value ? 'left-[18px]' : 'left-0.5')} />
      </span>
    </button>
  );
}

export function DemoBanner() {
  return (
    <div className="mb-5 flex items-center gap-3 rounded-xl border border-violet-400/40 bg-violet-500/10 px-4 py-3 text-sm text-violet-200">
      <FlaskConical size={18} />
      <span>
        <b>DEMONSTRATION DATA.</b> These numbers are generated examples for explaining the dashboard — they are NOT real visitor results.
      </span>
    </div>
  );
}
