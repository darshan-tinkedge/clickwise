import { motion } from 'framer-motion';
import { CheckCircle2, Home, Trophy, UserPlus, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BADGES } from '../../data/badges';
import { getScenario } from '../../data/scenarios';
import { getLeaderboard } from '../../services/storage';
import type { VisitorResult } from '../../types';
import { formatDuration } from '../../utils/format';
import { BadgeIcon } from '../ui/BadgeIcon';
import { Button } from '../ui/Button';

function rankTitle(acc: number) {
  if (acc === 100) return 'Master Cyber Detective';
  if (acc >= 80) return 'Senior Cyber Detective';
  if (acc >= 60) return 'Cyber Detective';
  if (acc >= 40) return 'Cyber Cadet';
  return 'Cyber Trainee';
}

export function ResultsView({ result, onNewVisitor }: { result: VisitorResult; onNewVisitor: () => void }) {
  const navigate = useNavigate();
  const rank = getLeaderboard(1000).findIndex((r) => r.id === result.id) + 1;

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="panel relative overflow-hidden p-8 text-center">
        <div className="absolute left-1/2 top-0 h-60 w-[600px] -translate-x-1/2 rounded-full bg-cyber-400/10 blur-3xl" />
        <div className="label-caps">Challenge complete</div>
        <h1 className="mt-2 text-4xl font-bold text-white md:text-5xl">Well done, {result.nickname}!</h1>
        <div className="mt-2 text-xl text-cyber-300">{rankTitle(result.accuracy)}</div>
        <div className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-5">
          <Big label="Final score" value={`${result.score}`} sub={`of ${result.maxScore}`} color="#facc15" />
          <Big label="Accuracy" value={`${result.accuracy}%`} color="#22d3ee" />
          <Big label="Correct" value={`${result.correct}`} color="#10b981" />
          <Big label="Incorrect" value={`${result.incorrect}`} color="#ef4444" />
          <Big label="Leaderboard rank" value={rank ? `#${rank}` : '—'} sub={formatDuration(result.durationMs)} color="#4d8dff" />
        </div>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="panel p-6">
          <h2 className="text-xl font-bold text-white">Achievement badges</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {BADGES.map((b, i) => {
              const earned = result.badges.includes(b.id);
              return (
                <motion.div key={b.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 + i * 0.07 }} className={`flex items-center gap-3 rounded-xl border p-3 ${earned ? 'border-white/10 bg-white/[0.04]' : 'border-white/5 opacity-50'}`}>
                  <BadgeIcon badge={b} size={48} earned={earned} />
                  <div>
                    <div className="font-semibold text-white">{b.name}</div>
                    <div className="text-xs text-slate-400">{earned ? b.description : `Locked · ${b.description}`}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
        <div className="panel p-6">
          <h2 className="text-xl font-bold text-white">Your investigation report</h2>
          <ul className="mt-4 space-y-2">
            {result.answers.map((a) => {
              const s = getScenario(a.scenarioId);
              return (
                <li key={a.scenarioId} className="flex items-center gap-3 rounded-xl bg-white/[0.03] p-3">
                  {a.correct ? <CheckCircle2 className="shrink-0 text-safe-400" /> : <XCircle className="shrink-0 text-danger-400" />}
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-semibold text-white">{s?.title}</div>
                    <div className="text-xs text-slate-400">{s?.category}</div>
                  </div>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${a.isPhishing ? 'bg-danger-500/15 text-danger-400' : 'bg-safe-500/15 text-safe-400'}`}>{a.isPhishing ? 'SCAM' : 'GENUINE'}</span>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 rounded-xl border border-cyber-400/20 bg-cyber-400/5 p-4 text-sm text-slate-300">
            <b className="text-white">Take-home rule:</b> Stop · Think · Verify. Never share OTPs, PINs or passwords — and you never need a PIN to receive money.
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <Button variant="primary" size="lg" icon={<UserPlus size={20} />} onClick={onNewVisitor}>
          NEXT VISITOR
        </Button>
        <Button size="lg" icon={<Trophy size={20} />} onClick={() => navigate('/leaderboard')}>
          View leaderboard
        </Button>
        <Button size="lg" variant="ghost" icon={<Home size={20} />} onClick={() => navigate('/')}>
          Home
        </Button>
      </div>
    </div>
  );
}

function Big({ label, value, sub, color }: { label: string; value: string; sub?: string; color: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <div className="text-xs uppercase tracking-wider text-slate-400">{label}</div>
      <div className="mt-1 font-display text-4xl font-bold" style={{ color }}>
        {value}
      </div>
      {sub && <div className="text-xs text-slate-500">{sub}</div>}
    </div>
  );
}
