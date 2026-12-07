import { BatteryMedium, Signal, Wifi } from 'lucide-react';
import type { ReactNode } from 'react';

export function PhoneFrame({ children, header, footer, bg = '#0b1220' }: { children: ReactNode; header?: ReactNode; footer?: ReactNode; bg?: string }) {
  return (
    <div className="mx-auto w-full max-w-[400px] rounded-[2.6rem] border border-white/15 bg-gradient-to-b from-slate-700 to-slate-900 p-2.5 shadow-2xl shadow-black/60">
      <div className="relative flex h-[560px] flex-col overflow-hidden rounded-[2.1rem]" style={{ background: bg }}>
        <div className="flex items-center justify-between px-6 pt-3 text-[11px] font-semibold text-slate-300">
          <span>9:41</span>
          <div className="absolute left-1/2 top-2 h-5 w-24 -translate-x-1/2 rounded-full bg-black" />
          <span className="flex items-center gap-1">
            <Signal size={12} /> <Wifi size={12} /> <BatteryMedium size={14} />
          </span>
        </div>
        {header}
        <div className="flex-1 overflow-y-auto">{children}</div>
        {footer}
        <div className="mx-auto mb-2 mt-1 h-1 w-28 rounded-full bg-white/40" />
      </div>
    </div>
  );
}
