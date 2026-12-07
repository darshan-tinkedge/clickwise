import { motion } from 'framer-motion';
import { Crown, Medal, Trash2, Trophy, UserPlus } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BadgeIcon } from '../components/ui/BadgeIcon';
import { Button } from '../components/ui/Button';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { PageHeader } from '../components/ui/PageHeader';
import { useSettings } from '../context/SettingsContext';
import { getBadge } from '../data/badges';
import { useStoredData } from '../hooks/useStoredData';
import { clearActiveChallenge, clearResults, getLeaderboard } from '../services/storage';
import { formatDuration, timeAgo } from '../utils/format';

const PODIUM = [
  { color: '#facc15', h: 'h-40', label: '1st' },
  { color: '#cbd5e1', h: 'h-32', label: '2nd' },
  { color: '#fb923c', h: 'h-24', label: '3rd' },
];

export default function LeaderboardPage() {
  const board = useStoredData(() => getLeaderboard(100));
  const { settings } = useSettings();
  const navigate = useNavigate();
  const [confirm, setConfirm] = useState(false);
  const top = board.slice(0, 3);
  const order = [1, 0, 2].filter((i) => top[i]);

  return (
    <div>
      <PageHeader
        eyebrow="Saved locally on this laptop"
        title="Leaderboard"
        subtitle="Top Cyber Detectives ranked by score, then accuracy, then speed."
        icon={<Trophy size={24} />}
        actions={
          <>
            <Button
              variant="primary"
              icon={<UserPlus size={16} />}
              onClick={() => {
                clearActiveChallenge();
                navigate('/challenge', { state: { fresh: Date.now() } });
              }}
            >
              New visitor challenge
            </Button>
            {!settings.exhibitionMode && (
              <Button variant="danger" icon={<Trash2 size={16} />} onClick={() => setConfirm(true)} disabled={!board.length}>
                Clear leaderboard
              </Button>
            )}
          </>
        }
      />

      {board.length === 0 ? (
        <div className="panel grid place-items-center p-16 text-center">
          <Trophy size={56} className="text-slate-600" />
          <h2 className="mt-4 text-2xl font-bold text-white">No detectives yet</h2>
          <p className="mt-1 text-slate-400">Be the first to complete the Cyber Challenge!</p>
          <Button className="mt-6" variant="primary" size="lg" onClick={() => navigate('/challenge')}>
            Start the challenge
          </Button>
        </div>
      ) : (
        <>
          <div className="mb-8 flex items-end justify-center gap-4">
            {order.map((i) => {
              const r = top[i];
              const p = PODIUM[i];
              return (
                <motion.div key={r.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * (3 - i) }} className="flex w-40 flex-col items-center md:w-52">
                  {i === 0 ? <Crown size={36} style={{ color: p.color }} /> : <Medal size={28} style={{ color: p.color }} />}
                  <div className="mt-1 max-w-full truncate text-lg font-bold text-white">{r.nickname}</div>
                  <div className="font-display text-2xl font-bold" style={{ color: p.color }}>
                    {r.score}
                  </div>
                  <div className="text-xs text-slate-400">{r.accuracy}% accuracy</div>
                  <div className={`mt-2 grid w-full ${p.h} place-items-center rounded-t-2xl border border-b-0 font-display text-3xl font-bold`} style={{ borderColor: `${p.color}66`, background: `linear-gradient(180deg, ${p.color}33, transparent)`, color: p.color }}>
                    {p.label}
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="panel overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead className="text-xs uppercase tracking-wider text-slate-400">
                <tr className="border-b border-white/10">
                  <th className="px-5 py-3">Rank</th>
                  <th className="px-5 py-3">Nickname</th>
                  <th className="px-5 py-3 text-right">Score</th>
                  <th className="px-5 py-3 text-right">Accuracy</th>
                  <th className="px-5 py-3">Badges</th>
                  <th className="px-5 py-3 text-right">Time</th>
                  <th className="px-5 py-3 text-right">When</th>
                </tr>
              </thead>
              <tbody>
                {board.map((r, i) => (
                  <tr key={r.id} className="border-b border-white/5 hover:bg-white/[0.03]">
                    <td className="px-5 py-3 font-display text-lg font-bold text-slate-300">#{i + 1}</td>
                    <td className="px-5 py-3 font-semibold text-white">{r.nickname}</td>
                    <td className="px-5 py-3 text-right font-mono text-lg font-bold text-warn-400">{r.score}</td>
                    <td className="px-5 py-3 text-right font-mono text-cyber-300">{r.accuracy}%</td>
                    <td className="px-5 py-3">
                      <div className="flex gap-1">
                        {r.badges.map((b) => {
                          const d = getBadge(b);
                          return d ? <BadgeIcon key={b} badge={d} size={26} /> : null;
                        })}
                      </div>
                    </td>
                    <td className="px-5 py-3 text-right text-sm text-slate-400">{formatDuration(r.durationMs)}</td>
                    <td className="px-5 py-3 text-right text-sm text-slate-500">{timeAgo(r.finishedAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      <ConfirmDialog
        open={confirm}
        title="Clear the leaderboard?"
        message="All saved visitor results on this laptop will be permanently deleted. This cannot be undone."
        confirmLabel="Yes, clear everything"
        danger
        onConfirm={() => {
          clearResults();
          setConfirm(false);
        }}
        onCancel={() => setConfirm(false)}
      />
    </div>
  );
}
