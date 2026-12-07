import { motion } from 'framer-motion';
import { AlertOctagon, ArrowRight, CheckCircle2, Lightbulb, XCircle } from 'lucide-react';
import type { Scenario, ScenarioAnswer } from '../../types';
import { Button } from '../ui/Button';

export function FeedbackPanel({ scenario, answer, isLast, onNext, onSelectHotspot }: { scenario: Scenario; answer: ScenarioAnswer; isLast: boolean; onNext: () => void; onSelectHotspot: (id: string) => void }) {
  const ok = answer.correct;
  const decisionText = answer.decision === 'timeout' ? 'Time ran out' : answer.decision === 'trust' ? 'You trusted this message' : 'You reported this message as phishing';
  const suspicious = scenario.hotspots.filter((h) => h.suspicious);
  const normal = scenario.hotspots.filter((h) => !h.suspicious);

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 16 }}
        className={`rounded-2xl border p-5 ${ok ? 'border-safe-500/40 bg-safe-500/10 shadow-glow-green' : 'border-danger-500/40 bg-danger-500/10 shadow-glow-red'}`}
      >
        <div className="flex items-center gap-3">
          {ok ? <CheckCircle2 size={40} className="text-safe-400" /> : <XCircle size={40} className="text-danger-400" />}
          <div>
            <div className={`font-display text-2xl font-bold ${ok ? 'text-safe-400' : 'text-danger-400'}`}>{ok ? 'Correct!' : 'Not quite!'}</div>
            <div className="text-sm text-slate-300">{decisionText}.</div>
          </div>
          <div className="ml-auto text-right">
            <div className="font-display text-3xl font-bold text-white">+{answer.points}</div>
            <div className="text-xs text-slate-400">points</div>
          </div>
        </div>
        <p className="mt-3 font-semibold text-white">{scenario.verdict}</p>
        {answer.breakdown.length > 0 && (
          <ul className="mt-3 space-y-1 text-sm">
            {answer.breakdown.map((b) => (
              <li key={b.label} className="flex justify-between text-slate-300">
                <span>{b.label}</span>
                <b className="text-safe-400">+{b.points}</b>
              </li>
            ))}
          </ul>
        )}
      </motion.div>

      <div className="panel p-4">
        <div className="label-caps mb-2">{scenario.isPhishing ? 'Warning signs in this message' : 'Clues that it is genuine'}</div>
        <p className="mb-2 text-xs text-slate-400">Tap a highlighted item in the message to see it.</p>
        <ul className="space-y-2">
          {(scenario.isPhishing ? suspicious : normal).map((h) => (
            <li key={h.id}>
              <button onClick={() => onSelectHotspot(h.id)} className="w-full rounded-lg border border-white/5 bg-white/[0.03] p-2.5 text-left text-sm hover:border-white/20">
                <div className="flex items-center gap-2 font-semibold text-white">
                  <span className={`h-2.5 w-2.5 rounded-full ${h.suspicious ? 'bg-danger-500' : 'bg-safe-500'}`} />
                  {h.label}
                  {answer.flagged.includes(h.id) && <span className="ml-auto text-xs text-warn-400">you flagged this</span>}
                </div>
                <div className="mt-0.5 text-slate-300">{h.explanation}</div>
              </button>
            </li>
          ))}
          {scenario.isPhishing &&
            normal.map((h) => (
              <li key={h.id} className="rounded-lg border border-white/5 p-2.5 text-sm text-slate-400">
                <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-safe-500" />
                <b className="text-slate-200">{h.label}:</b> {h.explanation}
              </li>
            ))}
        </ul>
      </div>

      <div className="panel p-4">
        <div className="flex items-start gap-3">
          <AlertOctagon size={20} className="mt-0.5 shrink-0 text-warn-400" />
          <div>
            <div className="font-semibold text-white">{scenario.isPhishing ? 'What could have happened' : 'Why it matters'}</div>
            <p className="text-sm text-slate-300">{scenario.consequence}</p>
          </div>
        </div>
        <div className="mt-3 flex items-start gap-3">
          <Lightbulb size={20} className="mt-0.5 shrink-0 text-cyber-300" />
          <div>
            <div className="font-semibold text-white">Remember</div>
            <p className="text-sm text-slate-300">{scenario.lesson}</p>
          </div>
        </div>
      </div>

      <Button variant="primary" size="lg" className="w-full" onClick={onNext} icon={<ArrowRight size={20} />} autoFocus>
        {isLast ? 'SEE MY RESULTS' : 'NEXT CHALLENGE'}
      </Button>
    </motion.div>
  );
}
