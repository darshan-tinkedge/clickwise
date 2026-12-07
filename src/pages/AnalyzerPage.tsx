import { AnimatePresence, motion } from 'framer-motion';
import { AtSign, Eraser, Link2, Lock, Mail, MessageCircle, MessageSquare, ScanSearch, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { AnalysisResultView } from '../components/analyzer/AnalysisResultView';
import { Button } from '../components/ui/Button';
import { PageHeader } from '../components/ui/PageHeader';
import { useSettings } from '../context/SettingsContext';
import { SAMPLE_MESSAGES } from '../data/samples';
import { analyseMessage } from '../services/detection-engine';
import { addActivity, addAnalysis } from '../services/storage';
import { CATEGORY_INFO } from '../services/explanations';
import type { AnalysisResult, InputType } from '../types';
import { cx } from '../utils/format';

const TYPES: { id: InputType; label: string; icon: typeof Mail; placeholder: string; senderLabel: string }[] = [
  { id: 'sms', label: 'SMS', icon: MessageSquare, placeholder: 'Paste the SMS text here…', senderLabel: 'Sender (number or ID, optional)' },
  { id: 'email', label: 'Email', icon: Mail, placeholder: 'Paste the email (subject and body) here…', senderLabel: 'Sender email address (optional)' },
  { id: 'url', label: 'URL / Link', icon: Link2, placeholder: 'Paste a web address, e.g. http://example-login.example/verify', senderLabel: '' },
  { id: 'whatsapp', label: 'WhatsApp-style', icon: MessageCircle, placeholder: 'Paste the chat message here…', senderLabel: 'Sender name or number (optional)' },
];

const MAX = 5000;

export default function AnalyzerPage() {
  const { engineConfig } = useSettings();
  const [type, setType] = useState<InputType>('sms');
  const [text, setText] = useState('');
  const [sender, setSender] = useState('');
  const [result, setResult] = useState<{ r: AnalysisResult; text: string } | null>(null);
  const t = TYPES.find((x) => x.id === type)!;

  const analyse = () => {
    const r = analyseMessage(text, { inputType: type, sender: type === 'url' ? '' : sender, config: engineConfig });
    setResult({ r, text });
    // Privacy: store ONLY anonymous facts, never the pasted text or sender.
    if (r.category !== 'inconclusive') {
      addAnalysis({ at: r.analysedAt, inputType: type, score: r.score, category: r.category, indicatorIds: r.indicators.map((i) => i.id) });
      addActivity({ type: 'analysis', text: `A${type === 'email' ? 'n email' : type === 'url' ? ' link' : type === 'sms' ? 'n SMS' : ' chat message'} was analysed — ${CATEGORY_INFO[r.category].label} (${r.score})` });
    }
    setTimeout(() => document.getElementById('analysis-result')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  };

  const clear = () => {
    setText('');
    setSender('');
    setResult(null);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Explainable detection engine"
        title="CLICKWISE THREAT ANALYZER"
        subtitle="Paste a suspicious SMS, email, link or chat message. CLICKWISE checks 12 warning indicators and explains every result. Everything runs offline on this laptop."
        icon={<ScanSearch size={24} />}
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className="panel p-6">
          <div className="label-caps mb-2">1 · Choose the input type</div>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
            {TYPES.map((x) => (
              <button
                key={x.id}
                onClick={() => setType(x.id)}
                className={cx('flex items-center justify-center gap-2 rounded-xl border px-3 py-3 font-semibold transition', type === x.id ? 'border-cyber-400/60 bg-cyber-400/15 text-white shadow-glow' : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-white')}
              >
                <x.icon size={18} /> {x.label}
              </button>
            ))}
          </div>

          {type !== 'url' && (
            <div className="mt-5">
              <label className="label-caps mb-2 flex items-center gap-1.5" htmlFor="sender">
                <AtSign size={13} /> {t.senderLabel}
              </label>
              <input
                id="sender"
                value={sender}
                maxLength={120}
                autoComplete="off"
                onChange={(e) => setSender(e.target.value)}
                placeholder={type === 'email' ? 'e.g. support@bank-verify.example' : 'e.g. +91 00012 34567 or VM-UNITYB'}
                className="w-full rounded-xl border border-white/10 bg-navy-950/70 px-4 py-2.5 text-white placeholder:text-slate-600 focus:border-cyber-400 focus:outline-none"
              />
            </div>
          )}

          <div className="mt-5">
            <label className="label-caps mb-2 block" htmlFor="msg">
              2 · Paste the {t.label.toLowerCase()}
            </label>
            <textarea
              id="msg"
              value={text}
              maxLength={MAX}
              onChange={(e) => setText(e.target.value)}
              rows={type === 'url' ? 3 : 8}
              placeholder={t.placeholder}
              spellCheck={false}
              className="w-full resize-y rounded-xl border border-white/10 bg-navy-950/70 px-4 py-3 font-mono text-[15px] leading-relaxed text-white placeholder:text-slate-600 focus:border-cyber-400 focus:outline-none"
            />
            <div className="mt-1 flex justify-between text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <Lock size={12} /> Your text is analysed locally and never saved or sent. Links are never opened.
              </span>
              <span>
                {text.length}/{MAX}
              </span>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <Button variant="primary" size="lg" icon={<ScanSearch size={20} />} onClick={analyse} disabled={!text.trim()}>
              ANALYSE
            </Button>
            <Button size="lg" icon={<Eraser size={18} />} onClick={clear} disabled={!text && !sender && !result}>
              CLEAR
            </Button>
          </div>
        </div>

        <div className="panel p-5">
          <div className="label-caps mb-3 flex items-center gap-1.5">
            <Sparkles size={13} /> Try a sample message
          </div>
          <p className="mb-3 text-xs text-slate-400">All samples are fictional.</p>
          <div className="grid gap-2">
            {SAMPLE_MESSAGES.map((s) => (
              <button
                key={s.id}
                onClick={() => {
                  setType(s.inputType);
                  setText(s.text);
                  setSender(s.sender ?? '');
                  setResult(null);
                }}
                className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.03] px-3 py-2 text-left text-sm text-slate-200 transition hover:border-cyber-400/40 hover:bg-white/[0.06]"
              >
                <span>{s.label}</span>
                <span className="text-[10px] uppercase tracking-wider text-slate-500">{TYPES.find((x) => x.id === s.inputType)?.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div id="analysis-result" className="mt-6 scroll-mt-24">
        <AnimatePresence mode="wait">
          {result && (
            <motion.div key={result.r.analysedAt} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <AnalysisResultView result={result.r} text={result.text} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
