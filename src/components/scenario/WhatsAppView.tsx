import { ChevronLeft, MoreVertical, Phone, Video } from 'lucide-react';
import type { WhatsAppContent } from '../../types';
import { PhoneFrame } from './PhoneFrame';
import { Hot, SegmentText } from './SegmentText';

/** A generic chat-app look (not a copy of any real app). */
export function WhatsAppView({ c }: { c: WhatsAppContent }) {
  return (
    <PhoneFrame
      bg="#0c1317"
      header={
        <div className="flex items-center gap-2 bg-[#1f2c33] px-3 py-2.5">
          <ChevronLeft size={20} className="text-slate-300" />
          <div className="grid h-9 w-9 place-items-center rounded-full text-sm font-bold text-white" style={{ background: c.avatarColor }}>
            {c.contactName.text.replace(/[^A-Za-z]/g, '').slice(0, 1) || '?'}
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-semibold text-white">
              <Hot id={c.contactName.hotspot}>{c.contactName.text}</Hot>
            </div>
            <div className="truncate text-[11px] text-slate-400">{c.number ?? 'Not in your contacts'}</div>
          </div>
          <Video size={18} className="text-slate-300" />
          <Phone size={16} className="ml-2 text-slate-300" />
          <MoreVertical size={18} className="ml-1 text-slate-300" />
        </div>
      }
      footer={<div className="mx-3 mb-2 rounded-full bg-[#1f2c33] px-4 py-2 text-sm text-slate-500">Message</div>}
    >
      <div className="space-y-2 px-3 py-4" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '16px 16px' }}>
        <div className="mx-auto mb-2 w-fit rounded-md bg-[#1f2c33] px-3 py-1 text-[11px] text-amber-200/80">⚠ This sender is not in your contacts</div>
        {c.messages.map((m, i) => (
          <div key={i} className="max-w-[88%] rounded-xl rounded-tl-sm bg-[#1f2c33] px-3 py-2 text-[14.5px] leading-relaxed text-slate-100">
            <SegmentText segments={m.body} />
            <div className="mt-1 text-right text-[10px] text-slate-400">{m.time}</div>
          </div>
        ))}
      </div>
    </PhoneFrame>
  );
}
