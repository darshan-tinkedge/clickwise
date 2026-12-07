import { ArrowDownLeft, ChevronLeft, Clock, ShieldQuestion } from 'lucide-react';
import { useState } from 'react';
import type { UpiContent } from '../../types';
import { PhoneFrame } from './PhoneFrame';
import { Hot, SegmentText } from './SegmentText';

export function UpiView({ c }: { c: UpiContent }) {
  const [notice, setNotice] = useState(false);
  return (
    <PhoneFrame
      bg="#f8fafc"
      header={
        <div className="flex items-center gap-3 bg-indigo-700 px-4 py-3 text-white">
          <ChevronLeft size={20} />
          <span className="font-display text-lg font-bold">{c.appName}</span>
          <span className="ml-auto rounded bg-white/20 px-2 py-0.5 text-[10px] font-semibold uppercase">Simulated app</span>
        </div>
      }
    >
      <div className="px-5 py-5 text-slate-800">
        <div className="flex items-center gap-2 text-sm font-semibold text-indigo-700">
          <ArrowDownLeft size={16} /> {c.title}
        </div>
        <div className="mt-4 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-full bg-indigo-100 text-xl font-bold text-indigo-700">{c.requester.text.slice(0, 1)}</div>
          <div>
            <div className="font-semibold">
              <Hot id={c.requester.hotspot}>{c.requester.text}</Hot>
            </div>
            <div className="font-mono text-xs text-slate-500">
              <Hot id={c.upiId.hotspot}>{c.upiId.text}</Hot>
            </div>
          </div>
        </div>
        <div className="mt-6 text-center">
          <div className="text-xs uppercase tracking-wider text-slate-500">is requesting</div>
          <div className="font-display text-4xl font-bold text-slate-900">
            <Hot id={c.amount.hotspot}>{c.amount.text}</Hot>
          </div>
        </div>
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-3 text-sm">
          <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Note from requester</div>
          <SegmentText segments={c.note} />
        </div>
        {c.expires && (
          <div className="mt-3 flex items-center justify-center gap-1 text-xs text-slate-500">
            <Clock size={12} /> {c.expires}
          </div>
        )}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button type="button" onClick={() => setNotice(true)} className="rounded-xl border border-slate-300 py-3 font-semibold text-slate-700">
            {c.secondaryAction}
          </button>
          <Hot id={c.primaryAction.hotspot} block>
            <button type="button" onClick={() => setNotice(true)} className="w-full rounded-xl bg-indigo-700 py-3 font-semibold text-white">
              {c.primaryAction.text}
            </button>
          </Hot>
        </div>
        {notice && (
          <p className="mt-3 flex items-start gap-2 rounded-lg bg-amber-100 p-2 text-xs text-amber-900">
            <ShieldQuestion size={14} className="mt-0.5 shrink-0" /> Simulation only — no real payment is possible. Use the decision buttons below to answer.
          </p>
        )}
      </div>
    </PhoneFrame>
  );
}
