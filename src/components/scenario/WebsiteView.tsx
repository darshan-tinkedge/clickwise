import { ChevronLeft, ChevronRight, Lock, RotateCw, ShieldAlert, X } from 'lucide-react';
import { useState } from 'react';
import type { WebsiteContent } from '../../types';
import { Hot, SegmentText } from './SegmentText';

/**
 * A simulated, generic website rendered INSIDE CLICKWISE.
 * Inputs are read-only with fictional sample values — nothing can be typed or submitted.
 */
export function WebsiteView({ c, onSubmit }: { c: WebsiteContent; onSubmit?: () => void }) {
  const [notice, setNotice] = useState(false);
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1526] shadow-2xl shadow-black/50">
      {/* Browser chrome */}
      <div className="bg-[#111a2e] px-3 pt-2">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-red-400/70" />
          <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
          <span className="h-3 w-3 rounded-full bg-green-400/70" />
          <div className="ml-3 flex max-w-[260px] items-center gap-2 rounded-t-lg bg-[#0d1526] px-3 py-1.5 text-xs text-slate-300">
            <span className="h-3 w-3 rounded-sm" style={{ background: c.brandColor }} />
            <span className="truncate">{c.tabTitle}</span>
            <X size={12} className="ml-1 shrink-0 text-slate-500" />
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 border-b border-white/10 bg-[#0d1526] px-3 py-2 text-slate-400">
        <ChevronLeft size={16} />
        <ChevronRight size={16} />
        <RotateCw size={14} />
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1.5 font-mono text-[13px]">
          {c.secure ? (
            <Lock size={13} className="shrink-0 text-slate-300" />
          ) : (
            <span className="flex shrink-0 items-center gap-1 text-[11px] font-sans font-semibold text-danger-400">
              <ShieldAlert size={13} /> Not secure
            </span>
          )}
          <span className="truncate text-slate-200">
            <Hot id={c.url.hotspot}>{c.url.text}</Hot>
          </span>
        </div>
      </div>
      {/* Page */}
      <div className="bg-slate-100 text-slate-800">
        <div className="flex items-center gap-2 px-5 py-3 text-white" style={{ background: c.brandColor }}>
          <div className="grid h-8 w-8 place-items-center rounded-md bg-white/20 font-bold">{c.siteName.slice(0, 1)}</div>
          <span className="font-display text-lg font-bold">{c.siteName}</span>
          <span className="ml-auto rounded bg-black/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider">Simulated page</span>
        </div>
        {c.banner && (
          <div className="bg-red-600 px-5 py-2 text-center text-sm font-semibold text-white">
            <SegmentText segments={c.banner} />
          </div>
        )}
        <div className="mx-auto max-w-md px-5 py-6">
          <h3 className="text-xl font-bold text-slate-900">{c.heading}</h3>
          {c.subheading && (
            <p className="mt-1 text-sm text-slate-600">
              <SegmentText segments={c.subheading} />
            </p>
          )}
          <form
            className="mt-4 space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
            }}
            autoComplete="off"
          >
            {c.fields.map((f) => (
              <Hot key={f.label} id={f.hotspot} block>
                <label className="block text-sm font-medium text-slate-700">
                  {f.label}
                  <input
                    readOnly
                    tabIndex={-1}
                    type={f.type}
                    value={f.sample}
                    aria-readonly
                    className="mt-1 block w-full cursor-not-allowed rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-slate-800"
                  />
                </label>
              </Hot>
            ))}
            <button
              type="button"
              onClick={() => (onSubmit ? onSubmit() : setNotice(true))}
              className="w-full rounded-md py-2.5 font-semibold text-white"
              style={{ background: c.brandColor }}
            >
              {c.button}
            </button>
            {notice && <p className="rounded bg-amber-100 px-3 py-2 text-xs text-amber-900">Simulation only — CLICKWISE never submits anything. Use the decision buttons to answer.</p>}
          </form>
          {c.extra && (
            <p className="mt-4 text-sm font-medium text-slate-700">
              <SegmentText segments={c.extra} />
            </p>
          )}
          <p className="mt-3 text-[11px] text-slate-500">Fields contain fictional sample values. Real passwords are never collected.</p>
        </div>
        {c.footer && (
          <div className="border-t border-slate-200 px-5 py-3 text-center text-xs text-slate-500">
            <SegmentText segments={c.footer} />
          </div>
        )}
      </div>
    </div>
  );
}
