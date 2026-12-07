import { ChevronLeft, Info, User } from 'lucide-react';
import type { SmsContent } from '../../types';
import { PhoneFrame } from './PhoneFrame';
import { Hot, SegmentText } from './SegmentText';

export function SmsView({ c }: { c: SmsContent }) {
  return (
    <PhoneFrame
      header={
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <ChevronLeft size={20} className="text-electric-400" />
          <div className="grid h-9 w-9 place-items-center rounded-full bg-slate-600 text-slate-200">
            <User size={18} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate font-semibold text-white">
              <Hot id={c.sender.hotspot}>{c.sender.text}</Hot>
            </div>
            <div className="text-[11px] text-slate-400">Text Message · SMS</div>
          </div>
          <Info size={18} className="text-electric-400" />
        </div>
      }
      footer={
        <div className="mx-3 mb-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-500">Text message</div>
      }
    >
      <div className="px-4 py-4">
        <div className="mb-3 text-center text-[11px] text-slate-500">{c.time}</div>
        <div className="max-w-[88%] rounded-2xl rounded-bl-md bg-slate-700/80 px-4 py-3 text-[15px] leading-relaxed text-slate-100">
          <SegmentText segments={c.body} />
        </div>
      </div>
    </PhoneFrame>
  );
}
