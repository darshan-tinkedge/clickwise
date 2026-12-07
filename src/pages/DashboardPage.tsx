import { Activity, BookOpen, Crosshair, Gauge, LayoutDashboard, MonitorPlay, Presentation, ScanSearch, ShieldCheck, Target, Trophy, User, Users } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { DemoBanner, DemoToggle } from '../components/ui/DemoToggle';
import { PageHeader } from '../components/ui/PageHeader';
import { DemoTag, Pill } from '../components/ui/Pill';
import { StatCard } from '../components/ui/StatCard';
import { demoAnalyses, demoResults } from '../data/demoStats';
import { getScenario } from '../data/scenarios';
import { useStoredData } from '../hooks/useStoredData';
import { computeAggregates } from '../services/stats';
import { getActiveChallenge, getActivity, getAnalyses, getCounters, getResults } from '../services/storage';
import { formatDuration, timeAgo } from '../utils/format';

export default function DashboardPage() {
  const navigate = useNavigate();
  const [demo, setDemo] = useState(false);
  const realResults = useStoredData(getResults);
  const realAnalyses = useStoredData(getAnalyses);
  const activity = useStoredData(getActivity);
  const active = useStoredData(getActiveChallenge);
  const counters = useStoredData(getCounters);
  const results = demo ? demoResults() : realResults;
  const agg = computeAggregates(results, demo ? demoAnalyses() : realAnalyses);
  const top = [...results].sort((a, b) => b.score - a.score || b.accuracy - a.accuracy).slice(0, 5);
  const activeScore = active?.answers.reduce((a, b) => a + b.points, 0) ?? 0;

  return (
    <div>
      <PageHeader
        eyebrow="Exhibition control centre"
        title="Dashboard"
        subtitle="Live overview of this exhibition — calculated from results stored on this laptop."
        icon={<LayoutDashboard size={24} />}
        actions={<DemoToggle value={demo} onChange={setDemo} />}
      />
      {demo && <DemoBanner />}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Challenges completed" value={agg.challengesCompleted} icon={<Crosshair size={18} />} accent="#22d3ee" hint={`${agg.visitors} unique nicknames`} />
        <StatCard label="Threats identified" value={agg.threatsIdentified} icon={<ShieldCheck size={18} />} accent="#ef4444" hint="Scams correctly reported in challenges" />
        <StatCard label="Average visitor score" value={agg.avgScore} icon={<Trophy size={18} />} accent="#facc15" hint="Points per completed challenge" />
        <StatCard label="Average detection accuracy" value={`${agg.avgAccuracy}%`} icon={<Target size={18} />} accent="#10b981" hint={`${agg.totalDecisions} decisions made`} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="panel p-6">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold text-white">
              <User size={18} className="text-cyber-300" /> Current visitor
            </h2>
            {active ? <Pill tone="green">In progress</Pill> : <Pill>Idle</Pill>}
          </div>
          {active ? (
            <div className="mt-4 space-y-3">
              <div className="font-display text-3xl font-bold text-white">{active.nickname}</div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <Mini label="Progress" value={`${active.answers.length}/${active.scenarioIds.length}`} />
                <Mini label="Score" value={`${activeScore}`} />
                <Mini label="Correct" value={`${active.answers.filter((a) => a.correct).length}`} />
              </div>
              <div className="text-sm text-slate-400">
                Now on: <span className="text-slate-200">{getScenario(active.scenarioIds[active.index])?.title}</span> · started {timeAgo(active.startedAt)}
              </div>
              <Button variant="primary" className="w-full" onClick={() => navigate('/challenge')}>
                Resume challenge
              </Button>
            </div>
          ) : (
            <div className="mt-4">
              <p className="text-slate-400">No visitor is playing right now.</p>
              <Button variant="primary" className="mt-4 w-full" icon={<Crosshair size={18} />} onClick={() => navigate('/challenge')}>
                Start a new visitor
              </Button>
            </div>
          )}
        </div>

        <div className="panel p-6">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold text-white">
              <Trophy size={18} className="text-warn-400" /> Leaderboard preview
            </h2>
            {demo && <DemoTag />}
          </div>
          {top.length ? (
            <ol className="mt-4 space-y-2">
              {top.map((r, i) => (
                <li key={r.id} className="flex items-center gap-3 rounded-lg bg-white/[0.03] px-3 py-2">
                  <span className="w-6 font-display font-bold text-slate-400">#{i + 1}</span>
                  <span className="flex-1 truncate font-semibold text-white">{r.nickname}</span>
                  <span className="font-mono text-sm text-cyber-300">{r.accuracy}%</span>
                  <span className="w-12 text-right font-mono font-bold text-warn-400">{r.score}</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-4 text-slate-400">No results yet.</p>
          )}
          <Button variant="ghost" className="mt-3 w-full" onClick={() => navigate('/leaderboard')}>
            Full leaderboard
          </Button>
        </div>

        <div className="panel p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold text-white">
            <Activity size={18} className="text-safe-400" /> Recent activity
          </h2>
          {activity.length ? (
            <ul className="mt-4 max-h-72 space-y-2 overflow-y-auto pr-1">
              {activity.slice(0, 12).map((a) => (
                <li key={`${a.at}-${a.text}`} className="flex gap-3 text-sm">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: { challenge: '#22d3ee', analysis: '#facc15', 'attack-demo': '#ef4444', academy: '#10b981' }[a.type] }} />
                  <div>
                    <div className="text-slate-200">{a.text}</div>
                    <div className="text-xs text-slate-500">{timeAgo(a.at)}</div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-slate-400">Activity from challenges, the analyser and the attack demo will appear here.</p>
          )}
          <p className="mt-3 text-[11px] text-slate-500">Real activity only (never demo).</p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Messages analysed" value={agg.analysed} icon={<ScanSearch size={18} />} accent="#4d8dff" hint={`${agg.analysedPhishing} flagged as potential phishing`} />
        <StatCard label="Genuine messages recognised" value={agg.genuineIdentified} icon={<Gauge size={18} />} accent="#34d399" hint="Correctly trusted in challenges" />
        <StatCard label="Attack demos completed" value={demo ? 9 : counters.attackDemos} icon={<MonitorPlay size={18} />} accent="#f87171" hint={demo ? 'Demo value' : 'Real count'} />
        <StatCard label="Academy lessons opened" value={demo ? 27 : counters.academyViews} icon={<BookOpen size={18} />} accent="#a78bfa" hint={demo ? 'Demo value' : 'Real count'} />
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Button icon={<Users size={16} />} onClick={() => navigate('/statistics')}>
          Detailed statistics
        </Button>
        <Button icon={<Presentation size={16} />} onClick={() => navigate('/presenter')}>
          Presenter Mode
        </Button>
        {realResults.length > 0 && <span className="self-center text-sm text-slate-500">Last result: {timeAgo(realResults[realResults.length - 1].finishedAt)} · avg time {formatDuration(realResults.reduce((a, r) => a + r.durationMs, 0) / realResults.length)}</span>}
      </div>
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white/[0.04] p-2">
      <div className="font-display text-xl font-bold text-white">{value}</div>
      <div className="text-[11px] text-slate-400">{label}</div>
    </div>
  );
}
