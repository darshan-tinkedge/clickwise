import { Database, Monitor, RotateCcw, Settings, SlidersHorizontal, Trash2 } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Button } from '../components/ui/Button';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { PageHeader } from '../components/ui/PageHeader';
import { useSettings } from '../context/SettingsContext';
import { ALL_SCENARIOS } from '../data/scenarios';
import { cloneConfig, INDICATOR_ORDER } from '../services/detection-engine';
import { clearActiveChallenge, clearAllData, clearAnalyses, clearResults } from '../services/storage';
import type { IndicatorId } from '../types';
import { cx } from '../utils/format';

function Row({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 py-4 last:border-0">
      <div className="max-w-xl">
        <div className="font-semibold text-white">{label}</div>
        {hint && <div className="text-sm text-slate-400">{hint}</div>}
      </div>
      <div>{children}</div>
    </div>
  );
}

function Toggle({ value, onChange, label }: { value: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button role="switch" aria-checked={value} aria-label={label} onClick={() => onChange(!value)} className={cx('relative h-7 w-12 rounded-full transition', value ? 'bg-cyber-500' : 'bg-white/15')}>
      <span className={cx('absolute top-1 h-5 w-5 rounded-full bg-white transition', value ? 'left-6' : 'left-1')} />
    </button>
  );
}

function NumberInput({ value, onChange, min, max, step = 1, suffix }: { value: number; onChange: (v: number) => void; min: number; max: number; step?: number; suffix?: string }) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => {
          const v = Number(e.target.value);
          if (!Number.isNaN(v)) onChange(Math.min(max, Math.max(min, v)));
        }}
        className="w-24 rounded-lg border border-white/10 bg-navy-950/70 px-3 py-2 text-right font-mono text-white focus:border-cyber-400 focus:outline-none"
      />
      {suffix && <span className="text-sm text-slate-400">{suffix}</span>}
    </div>
  );
}

type Pending = 'session' | 'leaderboard' | 'analyses' | 'all' | null;

export default function SettingsPage() {
  const { settings, updateSettings, engineConfig, updateEngineConfig, resetEngine } = useSettings();
  const [pending, setPending] = useState<Pending>(null);
  const [done, setDone] = useState('');

  const setWeight = (id: IndicatorId, patch: Partial<{ weight: number; enabled: boolean }>) => {
    const c = cloneConfig(engineConfig);
    c.indicators[id] = { ...c.indicators[id], ...patch };
    updateEngineConfig(c);
  };

  const actions: Record<Exclude<Pending, null>, { title: string; msg: string; run: () => void }> = {
    session: { title: 'Reset current session?', msg: 'The visitor currently playing will lose their progress.', run: clearActiveChallenge },
    leaderboard: { title: 'Clear leaderboard?', msg: 'All saved visitor results will be permanently deleted.', run: clearResults },
    analyses: { title: 'Clear analyser statistics?', msg: 'All anonymous analyser counts will be deleted.', run: clearAnalyses },
    all: {
      title: 'Factory reset CLICKWISE?',
      msg: 'Deletes ALL results, statistics, activity and settings on this laptop.',
      run: () => {
        clearAllData();
        resetEngine();
        window.location.reload();
      },
    },
  };

  return (
    <div>
      <PageHeader eyebrow="For the presenter / staff" title="Settings" subtitle="Configure Exhibition Mode, the challenge and the detection engine. All settings are saved on this laptop." icon={<Settings size={24} />} />
      {done && <div className="mb-4 rounded-xl border border-safe-500/40 bg-safe-500/10 px-4 py-3 text-sm text-safe-400">{done}</div>}

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="space-y-6">
          <section className="panel p-6">
            <h2 className="flex items-center gap-2 text-xl font-bold text-white">
              <Monitor size={20} className="text-cyber-300" /> Exhibition Mode
            </h2>
            <Row label="Exhibition Mode" hint="Larger text, visitor-only navigation, automatic reset after inactivity. Staff shortcut: Ctrl + Shift + E.">
              <Toggle label="Exhibition mode" value={settings.exhibitionMode} onChange={(v) => updateSettings({ exhibitionMode: v })} />
            </Row>
            <Row label="Return to welcome screen after inactivity" hint="Shows a 10-second 'Are you still there?' warning first.">
              <NumberInput value={settings.inactivitySeconds} min={20} max={900} step={10} suffix="seconds" onChange={(v) => updateSettings({ inactivitySeconds: v })} />
            </Row>
            <Row label="Messages per visitor" hint={`About 25–35 seconds each. 6 ≈ 3 minutes. (Library has ${ALL_SCENARIOS.length} scenarios.)`}>
              <NumberInput value={settings.scenariosPerVisitor} min={3} max={ALL_SCENARIOS.length} suffix="messages" onChange={(v) => updateSettings({ scenariosPerVisitor: v })} />
            </Row>
            <Row label="Optional time limit per message" hint="0 = no limit. If time runs out, the answer counts as incorrect.">
              <NumberInput value={settings.questionTimeLimit} min={0} max={300} step={5} suffix="seconds" onChange={(v) => updateSettings({ questionTimeLimit: v })} />
            </Row>
            <Row label="Show timer during challenge">
              <Toggle label="Show timer" value={settings.showTimer} onChange={(v) => updateSettings({ showTimer: v })} />
            </Row>
          </section>

          <section className="panel p-6">
            <h2 className="flex items-center gap-2 text-xl font-bold text-white">
              <Database size={20} className="text-cyber-300" /> Data management
            </h2>
            <p className="mt-1 text-sm text-slate-400">All data is stored only in this browser (localStorage).</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Button icon={<RotateCcw size={16} />} onClick={() => setPending('session')}>
                Reset current session
              </Button>
              <Button variant="danger" icon={<Trash2 size={16} />} onClick={() => setPending('leaderboard')}>
                Clear leaderboard
              </Button>
              <Button variant="danger" icon={<Trash2 size={16} />} onClick={() => setPending('analyses')}>
                Clear analyser statistics
              </Button>
              <Button variant="danger" icon={<Trash2 size={16} />} onClick={() => setPending('all')}>
                Factory reset (everything)
              </Button>
            </div>
          </section>
        </div>

        <section className="panel p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-xl font-bold text-white">
              <SlidersHorizontal size={20} className="text-cyber-300" /> Detection engine
            </h2>
            <Button size="sm" icon={<RotateCcw size={14} />} onClick={() => { resetEngine(); setDone('Detection engine restored to default weights.'); }}>
              Restore defaults
            </Button>
          </div>
          <p className="mt-1 text-sm text-slate-400">Each indicator adds up to its weight to the risk score (total capped at 100).</p>
          <div className="mt-4 space-y-3">
            {INDICATOR_ORDER.map((id) => {
              const ind = engineConfig.indicators[id];
              return (
                <div key={id} className={cx('rounded-xl bg-white/[0.03] p-3', !ind.enabled && 'opacity-50')}>
                  <div className="flex items-center gap-3">
                    <Toggle label={`Enable ${ind.name}`} value={ind.enabled} onChange={(v) => setWeight(id, { enabled: v })} />
                    <span className="flex-1 text-sm font-medium text-white">{ind.name}</span>
                    <span className="w-10 text-right font-mono text-cyber-300">{ind.weight}</span>
                  </div>
                  <input type="range" min={0} max={50} value={ind.weight} disabled={!ind.enabled} onChange={(e) => setWeight(id, { weight: Number(e.target.value) })} className="mt-2 w-full accent-cyan-400" aria-label={`${ind.name} weight`} />
                </div>
              );
            })}
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="text-sm text-slate-300">
              "Suspicious" starts at
              <div className="mt-1">
                <NumberInput value={engineConfig.thresholds.suspicious} min={5} max={engineConfig.thresholds.phishing - 1} onChange={(v) => updateEngineConfig({ ...cloneConfig(engineConfig), thresholds: { ...engineConfig.thresholds, suspicious: v } })} />
              </div>
            </label>
            <label className="text-sm text-slate-300">
              "Potential phishing" starts at
              <div className="mt-1">
                <NumberInput value={engineConfig.thresholds.phishing} min={engineConfig.thresholds.suspicious + 1} max={99} onChange={(v) => updateEngineConfig({ ...cloneConfig(engineConfig), thresholds: { ...engineConfig.thresholds, phishing: v } })} />
              </div>
            </label>
            <label className="text-sm text-slate-300">
              Weak-evidence factor
              <div className="mt-1">
                <NumberInput value={engineConfig.singleEvidenceFactor} min={0.1} max={1} step={0.1} onChange={(v) => updateEngineConfig({ ...cloneConfig(engineConfig), singleEvidenceFactor: Math.round(v * 10) / 10 })} />
              </div>
            </label>
            <label className="text-sm text-slate-300">
              Combination bonus (points / min. indicators)
              <div className="mt-1 flex gap-2">
                <NumberInput value={engineConfig.combination.bonus} min={0} max={30} onChange={(v) => updateEngineConfig({ ...cloneConfig(engineConfig), combination: { ...engineConfig.combination, bonus: v } })} />
                <NumberInput value={engineConfig.combination.minIndicators} min={2} max={12} onChange={(v) => updateEngineConfig({ ...cloneConfig(engineConfig), combination: { ...engineConfig.combination, minIndicators: v } })} />
              </div>
            </label>
          </div>
        </section>
      </div>

      <ConfirmDialog
        open={pending !== null}
        title={pending ? actions[pending].title : ''}
        message={pending ? actions[pending].msg : ''}
        confirmLabel="Yes, continue"
        danger
        onConfirm={() => {
          if (!pending) return;
          actions[pending].run();
          setDone(`${actions[pending].title.replace('?', '')} — done.`);
          setPending(null);
        }}
        onCancel={() => setPending(null)}
      />
    </div>
  );
}
