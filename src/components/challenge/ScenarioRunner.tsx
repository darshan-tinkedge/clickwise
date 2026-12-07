import { AnimatePresence, motion } from 'framer-motion';
import { Flag, Info, MapPin, RotateCcw, Search, ShieldAlert, ShieldCheck, Timer, Trophy } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSettings } from '../../context/SettingsContext';
import type { ActiveChallenge, Decision, Scenario, ScenarioAnswer } from '../../types';
import { scoreAnswer } from '../../services/scoring';
import { cx } from '../../utils/format';
import { HotspotContext, type HotspotMode } from '../scenario/HotspotContext';
import { ScenarioViewer } from '../scenario/ScenarioViewer';
import { Button } from '../ui/Button';
import { Pill } from '../ui/Pill';
import { FeedbackPanel } from './FeedbackPanel';

const CHANNEL_LABEL = { sms: 'SMS', email: 'Email', whatsapp: 'Chat message', website: 'Website', upi: 'UPI app' } as const;
const DIFF_TONE = { easy: 'green', medium: 'yellow', hard: 'red' } as const;

interface Props {
  challenge: ActiveChallenge;
  scenario: Scenario;
  onAnswer: (a: ScenarioAnswer) => void;
  onNext: () => void;
  onReset: () => void;
}

export function ScenarioRunner({ challenge, scenario, onAnswer, onNext, onReset }: Props) {
  const { settings } = useSettings();
  const [phase, setPhase] = useState<'decide' | 'investigate' | 'feedback'>('decide');
  const [flagged, setFlagged] = useState<string[]>([]);
  const [active, setActive] = useState<string | null>(null);
  const [answer, setAnswer] = useState<ScenarioAnswer | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const start = useRef(Date.now());

  // Reset local state whenever the scenario changes.
  useEffect(() => {
    setPhase('decide');
    setFlagged([]);
    setActive(null);
    setAnswer(null);
    setElapsed(0);
    start.current = Date.now();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [scenario.id]);

  const decide = useCallback(
    (d: Decision | 'timeout') => {
      if (answer) return;
      const a = scoreAnswer(scenario, d, phase === 'investigate', flagged, Date.now() - start.current);
      setAnswer(a);
      setActive(null);
      setPhase('feedback');
      onAnswer(a);
    },
    [answer, scenario, phase, flagged, onAnswer],
  );

  // Timer + optional time limit
  useEffect(() => {
    if (phase === 'feedback') return;
    const t = window.setInterval(() => setElapsed(Date.now() - start.current), 250);
    return () => window.clearInterval(t);
  }, [phase, scenario.id]);
  const limitMs = settings.questionTimeLimit * 1000;
  const remaining = limitMs ? Math.max(0, limitMs - elapsed) : 0;
  useEffect(() => {
    if (limitMs && phase !== 'feedback' && elapsed >= limitMs) decide('timeout');
  }, [elapsed, limitMs, phase, decide]);

  const hotspotMap = useMemo(() => Object.fromEntries(scenario.hotspots.map((h) => [h.id, h])), [scenario]);
  const mode: HotspotMode = phase === 'investigate' ? 'investigate' : phase === 'feedback' ? 'reveal' : 'view';
  const onSelect = (id: string) => {
    if (phase === 'investigate') {
      setFlagged((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
    }
    setActive(id);
  };

  const score = challenge.answers.reduce((a, b) => a + b.points, 0);
  const n = challenge.index + 1;
  const total = challenge.scenarioIds.length;
  const activeHotspot = active ? hotspotMap[active] : null;

  return (
    <div>
      {/* Progress header */}
      <div className="panel mb-5 flex flex-wrap items-center gap-4 p-4">
        <div className="min-w-[200px] flex-1">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-white">
              Challenge {n} of {total}
            </span>
            <span className="text-slate-400">Detective {challenge.nickname}</span>
          </div>
          <div className="mt-2 flex gap-1.5">
            {challenge.scenarioIds.map((id, i) => {
              const a = challenge.answers[i];
              return <div key={id} className={cx('h-2 flex-1 rounded-full transition', a ? (a.correct ? 'bg-safe-500' : 'bg-danger-500') : i === challenge.index ? 'bg-cyber-400 shadow-glow' : 'bg-white/10')} />;
            })}
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-white/[0.04] px-4 py-2">
          <Trophy size={18} className="text-warn-400" />
          <motion.span key={score} initial={{ scale: 1.4, color: '#34d399' }} animate={{ scale: 1, color: '#ffffff' }} className="font-display text-xl font-bold">
            {score}
          </motion.span>
          <span className="text-xs text-slate-400">pts</span>
        </div>
        {settings.showTimer && (
          <div className={cx('flex items-center gap-2 rounded-xl px-4 py-2 font-mono', limitMs && remaining < 10000 && phase !== 'feedback' ? 'bg-danger-500/15 text-danger-400' : 'bg-white/[0.04] text-slate-200')}>
            <Timer size={18} />
            {limitMs ? `${Math.ceil(remaining / 1000)}s left` : `${Math.floor(elapsed / 1000)}s`}
          </div>
        )}
        <Button size="sm" variant="ghost" icon={<RotateCcw size={15} />} onClick={onReset}>
          Reset session
        </Button>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.25fr_1fr]">
        {/* Left: situation + message */}
        <div>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <Pill tone="cyan">{CHANNEL_LABEL[scenario.channel]}</Pill>
            <Pill tone={DIFF_TONE[scenario.difficulty]}>{scenario.difficulty.toUpperCase()}</Pill>
            {phase === 'feedback' && <Pill tone="slate">{scenario.category}</Pill>}
          </div>
          <div className="mb-4 flex items-start gap-3 rounded-xl border border-electric-500/30 bg-electric-500/10 p-4">
            <MapPin size={20} className="mt-0.5 shrink-0 text-electric-400" />
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-electric-400">Your situation</div>
              <p className="text-slate-200">{scenario.context}</p>
            </div>
          </div>
          <HotspotContext.Provider value={{ mode, hotspots: hotspotMap, flagged, active, onSelect }}>
            <motion.div key={scenario.id} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }}>
              <ScenarioViewer scenario={scenario} />
            </motion.div>
          </HotspotContext.Provider>
          {phase === 'feedback' && (
            <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-danger-500/60" /> warning sign</span>
              <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-safe-500/50" /> normal / trustworthy detail</span>
            </div>
          )}
        </div>

        {/* Right: decision panel */}
        <div className="xl:sticky xl:top-24 xl:self-start">
          <AnimatePresence mode="wait">
            {phase === 'decide' && (
              <motion.div key="decide" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="panel p-6">
                <h2 className="text-2xl font-bold text-white">What will you do?</h2>
                <p className="mt-1 text-slate-400">Read the situation and the message carefully. Then choose.</p>
                <div className="mt-6 space-y-3">
                  <DecisionButton tone="green" icon={<ShieldCheck size={26} />} title="TRUST THIS MESSAGE" desc="I think it is genuine" onClick={() => decide('trust')} />
                  <DecisionButton tone="red" icon={<ShieldAlert size={26} />} title="REPORT AS PHISHING" desc="I think it is a scam" onClick={() => decide('report')} />
                  <DecisionButton tone="cyan" icon={<Search size={26} />} title="INVESTIGATE FURTHER" desc="Inspect details & flag warning signs (+bonus points)" onClick={() => setPhase('investigate')} />
                </div>
              </motion.div>
            )}
            {phase === 'investigate' && (
              <motion.div key="inv" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                <div className="panel p-5">
                  <div className="flex items-center gap-2 text-cyber-300">
                    <Search size={20} />
                    <h2 className="text-xl font-bold text-white">Investigation mode</h2>
                  </div>
                  <p className="mt-2 text-slate-300">
                    Items with a <span className="rounded px-1 outline outline-2 outline-dashed outline-cyber-400/60">dashed outline</span> can be inspected. Tap one to inspect it and{' '}
                    <Flag size={14} className="inline text-warn-400" /> flag it as a warning sign. Tap again to un-flag.
                  </p>
                </div>
                <div className="panel min-h-[120px] p-5">
                  <div className="label-caps mb-2 flex items-center gap-1.5">
                    <Info size={14} /> Inspector
                  </div>
                  {activeHotspot ? (
                    <div>
                      <div className="flex items-center gap-2 font-semibold text-white">
                        {activeHotspot.label}
                        {flagged.includes(activeHotspot.id) ? <Pill tone="yellow" icon={<Flag size={11} />}>Flagged</Pill> : <Pill tone="slate">Not flagged</Pill>}
                      </div>
                      <p className="mt-1 text-slate-300">{activeHotspot.inspect}</p>
                    </div>
                  ) : (
                    <p className="text-slate-500">Select an outlined item in the message to see details here.</p>
                  )}
                  <div className="mt-3 text-sm text-slate-400">
                    Flagged: <b className="text-warn-400">{flagged.length}</b> item{flagged.length === 1 ? '' : 's'}
                  </div>
                </div>
                <div className="panel p-5">
                  <div className="mb-3 font-semibold text-white">Your final decision</div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <DecisionButton tone="green" compact icon={<ShieldCheck size={22} />} title="TRUST" desc="It's genuine" onClick={() => decide('trust')} />
                    <DecisionButton tone="red" compact icon={<ShieldAlert size={22} />} title="REPORT" desc="It's phishing" onClick={() => decide('report')} />
                  </div>
                </div>
              </motion.div>
            )}
            {phase === 'feedback' && answer && (
              <FeedbackPanel key="fb" scenario={scenario} answer={answer} isLast={n === total} onNext={onNext} onSelectHotspot={(id) => setActive(id)} />
            )}
          </AnimatePresence>
          {phase === 'feedback' && activeHotspot && (
            <div className={cx('mt-4 rounded-xl border p-4 text-sm', activeHotspot.suspicious ? 'border-danger-500/40 bg-danger-500/10' : 'border-safe-500/40 bg-safe-500/10')}>
              <b className="text-white">{activeHotspot.label}: </b>
              <span className="text-slate-200">{activeHotspot.explanation}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function DecisionButton({ tone, icon, title, desc, onClick, compact }: { tone: 'green' | 'red' | 'cyan'; icon: React.ReactNode; title: string; desc: string; onClick: () => void; compact?: boolean }) {
  const styles = {
    green: 'border-safe-500/40 hover:bg-safe-500/15 hover:shadow-glow-green text-safe-400',
    red: 'border-danger-500/40 hover:bg-danger-500/15 hover:shadow-glow-red text-danger-400',
    cyan: 'border-cyber-400/40 hover:bg-cyber-400/15 hover:shadow-glow text-cyber-300',
  }[tone];
  return (
    <motion.button whileHover={{ x: compact ? 0 : 4 }} whileTap={{ scale: 0.98 }} onClick={onClick} className={cx('flex w-full items-center gap-4 rounded-2xl border bg-white/[0.03] text-left transition', compact ? 'p-4' : 'p-5', styles)}>
      {icon}
      <div>
        <div className={cx('font-display font-bold tracking-wide text-white', compact ? 'text-lg' : 'text-xl')}>{title}</div>
        <div className="text-sm text-slate-400">{desc}</div>
      </div>
    </motion.button>
  );
}
