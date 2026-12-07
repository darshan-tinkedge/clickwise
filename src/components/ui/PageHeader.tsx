import type { ReactNode } from 'react';

export function PageHeader({ eyebrow, title, subtitle, icon, actions }: { eyebrow?: string; title: string; subtitle?: ReactNode; icon?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="flex items-start gap-4">
        {icon && <div className="mt-1 grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-cyber-400/30 bg-cyber-400/10 text-cyber-300 shadow-glow">{icon}</div>}
        <div>
          {eyebrow && <div className="label-caps mb-1">{eyebrow}</div>}
          <h1 className="text-2xl font-bold text-white md:text-3xl">{title}</h1>
          {subtitle && <p className="mt-1 max-w-3xl text-slate-400">{subtitle}</p>}
        </div>
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}
