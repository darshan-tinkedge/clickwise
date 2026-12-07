import { motion } from 'framer-motion';
import { AlertTriangle, Bot, Calculator, CheckCircle2, GraduationCap, Info, Link2, ShieldAlert, Wrench } from 'lucide-react';
import { useState } from 'react';
import { useSettings } from '../../context/SettingsContext';
import { DISCLAIMER, explainSync } from '../../services/explanations';
import type { AnalysisResult } from '../../types';
import { cx } from '../../utils/format';
import { highlightParts } from '../../utils/highlight';
import { RISK_COLORS, RiskGauge } from '../ui/RiskGauge';

export function AnalysisResultView({ result, text }: { result: AnalysisResult; text: string }) {
  const { engineConfig } = useSettings();
  const report = explainSync(result);
  const [view, setView] = useState<'simple' | 'technical'>('simple');
  const color = RISK_COLORS[result.category];
  const terms = result.indicators.flatMap((i) => i.evidence.map((e) => e.text));
  const parts = highlightParts(text.slice(0, 5000), terms);

  return (
    <div className="space-y-5">
      {/* Summary */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="panel grid items-center gap-6 p-6 md:grid-cols-[auto_1fr]">
        <div className="mx-auto">
          <RiskGauge score={result.score} category={result.category} label={report.headline} />
        </div>
        <div>
          <div className="label-caps">Analysis result</div>
          <h2 className="mt-1 font-display text-3xl font-bold" style={{ color }}>
            {report.headline}
          </h2>
          <div className="mt-1 text-slate-300">
            Risk score: <b className="text-white">{result.category === 'inconclusive' ? '—' : `${result.score}/100`}</b> · {result.indicators.length} indicator{result.indicators.length === 1 ? '' : 's'} detected
          </div>
          <p className="mt-3 text-slate-300">{report.summary}</p>
          <div className="mt-4 rounded-xl border p-4" style={{ borderColor: `${color}55`, background: `${color}12` }}>
            <div className="flex items-center gap-2 font-semibold text-white">
              <ShieldAlert size={18} style={{ color }} /> Recommended action
            </div>
            <p className="mt-1 text-slate-200">{report.recommendedAction}</p>
          </div>
          <p className="mt-3 flex items-start gap-2 text-xs text-slate-400">
            <Info size={14} className="mt-0.5 shrink-0" /> {DISCLAIMER}
          </p>
        </div>
      </motion.div>

      {/* Indicators with explanation engine */}
      {result.indicators.length > 0 && (
        <div className="panel p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-bold text-white">Detected warnings</h3>
              <p className="text-sm text-slate-400">Explanation engine: converts technical findings into simple language.</p>
            </div>
            <div className="flex rounded-xl border border-white/10 bg-white/[0.03] p-1 text-sm">
              <button onClick={() => setView('simple')} className={cx('flex items-center gap-1.5 rounded-lg px-3 py-1.5', view === 'simple' ? 'bg-cyber-400/20 text-white' : 'text-slate-400')}>
                <GraduationCap size={15} /> Student-friendly
              </button>
              <button onClick={() => setView('technical')} className={cx('flex items-center gap-1.5 rounded-lg px-3 py-1.5', view === 'technical' ? 'bg-cyber-400/20 text-white' : 'text-slate-400')}>
                <Wrench size={15} /> Technical
              </button>
            </div>
          </div>
          <ul className="mt-5 space-y-3">
            {report.findings.map((f, i) => (
              <motion.li key={f.indicatorId} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }} className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
                <div className="flex flex-wrap items-center gap-3">
                  <AlertTriangle size={18} className={f.strength === 'strong' ? 'text-danger-400' : 'text-warn-400'} />
                  <span className="font-semibold text-white">{f.title}</span>
                  <span className={cx('rounded-full px-2 py-0.5 text-[11px] font-bold', f.strength === 'strong' ? 'bg-danger-500/15 text-danger-400' : 'bg-warn-400/15 text-warn-400')}>{f.strength === 'strong' ? 'STRONG' : 'PARTIAL'}</span>
                  <span className="ml-auto font-mono text-sm text-white">
                    +{f.points} <span className="text-slate-500">/ {f.weight}</span>
                  </span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                  <motion.div className="h-full rounded-full" style={{ background: f.strength === 'strong' ? '#ef4444' : '#facc15' }} initial={{ width: 0 }} animate={{ width: `${(f.points / Math.max(1, f.weight)) * 100}%` }} transition={{ duration: 0.6 }} />
                </div>
                {view === 'simple' ? (
                  <p className="mt-3 text-slate-200">{f.simple}</p>
                ) : (
                  <p className="mt-3 font-mono text-sm text-cyber-300">Technical finding: {f.technical}</p>
                )}
                <div className="mt-2 flex flex-wrap gap-2">
                  {f.evidence.slice(0, 4).map((e, j) => (
                    <span key={j} className="max-w-full rounded-lg border border-white/10 bg-navy-950/60 px-2 py-1 text-xs text-slate-300" title={e.note}>
                      <span className="font-mono text-warn-400">"{e.text.length > 60 ? e.text.slice(0, 60) + '…' : e.text}"</span>
                      {e.note && <span className="text-slate-500"> — {e.note}</span>}
                    </span>
                  ))}
                </div>
                <p className="mt-2 text-sm text-safe-400">Tip: {f.tip}</p>
              </motion.li>
            ))}
          </ul>
          <p className="mt-4 flex items-center gap-2 text-xs text-slate-500">
            <Bot size={14} /> {report.providerName}. This version does not use an AI model — see Presenter Mode for how AI could be added.
          </p>
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Transparent calculation */}
        <div className="panel p-6">
          <h3 className="flex items-center gap-2 text-lg font-bold text-white">
            <Calculator size={18} className="text-cyber-300" /> How this score was calculated
          </h3>
          <table className="mt-3 w-full text-sm">
            <tbody>
              {result.indicators.map((i) => (
                <tr key={i.id} className="border-b border-white/5">
                  <td className="py-1.5 text-slate-300">{i.name}</td>
                  <td className="py-1.5 text-right font-mono text-slate-400">{i.strength === 'strong' ? `${i.weight} × 1.0` : `${i.weight} × ${engineConfig.singleEvidenceFactor}`}</td>
                  <td className="py-1.5 text-right font-mono text-white">{i.points}</td>
                </tr>
              ))}
              {result.combinationBonus > 0 && (
                <tr className="border-b border-white/5">
                  <td className="py-1.5 text-slate-300">Combination bonus ({result.indicators.length} indicators ≥ {engineConfig.combination.minIndicators})</td>
                  <td />
                  <td className="py-1.5 text-right font-mono text-white">{result.combinationBonus}</td>
                </tr>
              )}
              <tr>
                <td className="pt-2 font-semibold text-white">Total (capped at 100)</td>
                <td className="pt-2 text-right font-mono text-slate-400">{result.rawTotal}</td>
                <td className="pt-2 text-right font-mono text-lg font-bold" style={{ color }}>
                  {result.category === 'inconclusive' ? '—' : result.score}
                </td>
              </tr>
            </tbody>
          </table>
          <div className="mt-4 flex h-3 overflow-hidden rounded-full text-[0px]">
            <div className="bg-safe-500" style={{ width: `${engineConfig.thresholds.suspicious}%` }} />
            <div className="bg-warn-400" style={{ width: `${engineConfig.thresholds.phishing - engineConfig.thresholds.suspicious}%` }} />
            <div className="flex-1 bg-danger-500" />
          </div>
          <div className="mt-1 flex justify-between text-[11px] text-slate-400">
            <span>Low risk 0–{engineConfig.thresholds.suspicious - 1}</span>
            <span>Suspicious {engineConfig.thresholds.suspicious}–{engineConfig.thresholds.phishing - 1}</span>
            <span>Potential phishing {engineConfig.thresholds.phishing}–100</span>
          </div>
        </div>

        {/* Highlighted message + links */}
        <div className="panel p-6">
          <h3 className="text-lg font-bold text-white">Message with highlighted evidence</h3>
          <div className="mt-3 max-h-56 overflow-y-auto whitespace-pre-wrap break-words rounded-xl bg-navy-950/70 p-4 font-mono text-sm leading-relaxed text-slate-300">
            {parts.map((p, i) => (p.hit ? <mark key={i} className="rounded bg-warn-400/25 px-0.5 text-warn-400">{p.text}</mark> : <span key={i}>{p.text}</span>))}
          </div>
          {result.urls.length > 0 && (
            <div className="mt-3">
              <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-300">
                <Link2 size={15} /> Links found (shown as text only — never opened)
              </div>
              <ul className="mt-1 space-y-1">
                {result.urls.map((u) => (
                  <li key={u} className="break-all font-mono text-xs text-slate-400">
                    {u}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {result.reassurances.length > 0 && (
            <div className="mt-3 space-y-1">
              {result.reassurances.map((r) => (
                <p key={r} className="flex items-start gap-2 text-xs text-slate-400">
                  <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-safe-400" /> {r}
                </p>
              ))}
              <p className="text-[11px] text-slate-500">Reassuring signs never guarantee that a message is safe.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
