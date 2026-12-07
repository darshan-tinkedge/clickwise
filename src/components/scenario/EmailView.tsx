import { Archive, FileText, Paperclip, Reply, Star, Trash2 } from 'lucide-react';
import type { EmailContent } from '../../types';
import { Hot, SegmentText } from './SegmentText';

export function EmailView({ c }: { c: EmailContent }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1526] shadow-2xl shadow-black/50">
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-2.5 text-slate-400">
        <span className="h-3 w-3 rounded-full bg-red-400/70" />
        <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
        <span className="h-3 w-3 rounded-full bg-green-400/70" />
        <span className="ml-3 text-xs font-semibold tracking-wide">Mail · Inbox</span>
        <div className="ml-auto flex gap-3">
          <Archive size={16} /> <Trash2 size={16} /> <Reply size={16} /> <Star size={16} />
        </div>
      </div>
      <div className="p-5 md:p-6">
        <h3 className="text-xl font-semibold text-white">
          <Hot id={c.subject.hotspot}>{c.subject.text}</Hot>
        </h3>
        <div className="mt-4 flex items-start gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-electric-500/30 font-bold text-white">{c.fromName.slice(0, 1)}</div>
          <div className="min-w-0 flex-1 text-sm">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-semibold text-white">{c.fromName}</span>
              <span className="font-mono text-slate-400">
                &lt;<Hot id={c.fromAddress.hotspot}>{c.fromAddress.text}</Hot>&gt;
              </span>
            </div>
            <div className="text-slate-500">
              to <Hot id={c.to.hotspot}>{c.to.text}</Hot>
            </div>
          </div>
          <div className="shrink-0 text-xs text-slate-500">{c.time}</div>
        </div>
        <div className="mt-5 space-y-3 text-[15px] leading-relaxed text-slate-200">
          {c.paragraphs.map((p, i) => (
            <p key={i}>
              <SegmentText segments={p} />
            </p>
          ))}
          {c.signature && <p className="whitespace-pre-line pt-2 text-slate-400">{c.signature}</p>}
        </div>
        {c.attachments && c.attachments.length > 0 && (
          <div className="mt-5 border-t border-white/10 pt-4">
            <div className="mb-2 flex items-center gap-1.5 text-xs text-slate-400">
              <Paperclip size={14} /> {c.attachments.length} attachment
            </div>
            <div className="flex flex-wrap gap-2">
              {c.attachments.map((a) => (
                <Hot key={a.name} id={a.hotspot}>
                  <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm">
                    <FileText size={18} className="text-danger-400" />
                    <span className="font-mono text-slate-200">{a.name}</span>
                    <span className="text-xs text-slate-500">{a.size}</span>
                  </span>
                </Hot>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
