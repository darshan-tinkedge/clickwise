import { BarChart3, CheckCircle2, ScanSearch, ShieldAlert, Users } from 'lucide-react';
import { useState } from 'react';
import { BarList, Donut } from '../components/ui/Charts';
import { DemoBanner, DemoToggle } from '../components/ui/DemoToggle';
import { PageHeader } from '../components/ui/PageHeader';
import { StatCard } from '../components/ui/StatCard';
import { BADGES } from '../data/badges';
import { demoAnalyses, demoResults } from '../data/demoStats';
import { useStoredData } from '../hooks/useStoredData';
import { computeAggregates } from '../services/stats';
import { getAnalyses, getResults } from '../services/storage';

export default function StatisticsPage() {
  const [demo, setDemo] = useState(false);
  const results = useStoredData(getResults);
  const analyses = useStoredData(getAnalyses);
  const agg = computeAggregates(demo ? demoResults() : results, demo ? demoAnalyses() : analyses);
  const noData = !demo && results.length === 0 && analyses.length === 0;

  return (
    <div>
      <PageHeader
        eyebrow={demo ? 'Demonstration data' : 'Actual data from this laptop'}
        title="Statistics"
        subtitle="How visitors are performing and which warning signs appear most often."
        icon={<BarChart3 size={24} />}
        actions={<DemoToggle value={demo} onChange={setDemo} />}
      />
      {demo && <DemoBanner />}
      {noData && (
        <div className="panel-soft mb-5 p-4 text-sm text-slate-400">
          No real data yet. Complete a challenge or analyse a message — or switch on <b className="text-violet-300">demo data</b> to preview the charts.
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total messages analysed" value={agg.analysed} icon={<ScanSearch size={18} />} accent="#4d8dff" />
        <StatCard label="Phishing detected" value={agg.analysedPhishing + agg.threatsIdentified} icon={<ShieldAlert size={18} />} accent="#ef4444" hint={`${agg.analysedPhishing} by analyser · ${agg.threatsIdentified} by visitors`} />
        <StatCard label="Genuine correctly identified" value={agg.genuineIdentified} icon={<CheckCircle2 size={18} />} accent="#10b981" hint="Trusted correctly in challenges" />
        <StatCard label="Challenges completed" value={agg.challengesCompleted} icon={<Users size={18} />} accent="#22d3ee" hint={`Avg accuracy ${agg.avgAccuracy}%`} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="panel p-6">
          <h2 className="text-lg font-bold text-white">Most common warning indicators</h2>
          <p className="mb-4 text-sm text-slate-400">From Threat Analyzer results (counts only — message text is never stored).</p>
          <BarList data={agg.indicatorCounts.slice(0, 8).map((i) => ({ label: i.name, value: i.count }))} color="#facc15" emptyText="No messages analysed yet" />
        </div>
        <div className="panel p-6">
          <h2 className="text-lg font-bold text-white">Analyser results by risk category</h2>
          <p className="mb-4 text-sm text-slate-400">How analysed messages were classified.</p>
          {agg.analysed ? (
            <Donut
              data={[
                { label: 'Potential phishing', value: agg.analysedPhishing, color: '#ef4444' },
                { label: 'Suspicious', value: agg.analysedSuspicious, color: '#facc15' },
                { label: 'Low risk', value: agg.analysedLow, color: '#10b981' },
              ]}
              centerLabel="analysed"
            />
          ) : (
            <p className="py-6 text-center text-sm text-slate-500">No messages analysed yet</p>
          )}
        </div>
        <div className="panel p-6">
          <h2 className="text-lg font-bold text-white">Visitor performance — accuracy</h2>
          <p className="mb-4 text-sm text-slate-400">Number of visitors in each accuracy range.</p>
          <BarList data={agg.challengesCompleted ? agg.accuracyBuckets.map((b, i) => ({ ...b, color: ['#ef4444', '#facc15', '#22d3ee', '#10b981'][i] })) : []} emptyText="No challenges completed yet" />
          <h3 className="mb-3 mt-6 font-semibold text-white">Score distribution</h3>
          <BarList data={agg.challengesCompleted ? agg.scoreBuckets : []} color="#4d8dff" emptyText="No challenges completed yet" />
        </div>
        <div className="panel p-6">
          <h2 className="text-lg font-bold text-white">Challenge completion by scenario</h2>
          <p className="mb-4 text-sm text-slate-400">Percentage of visitors who answered each scenario correctly (red = scam, green = genuine).</p>
          <BarList
            data={[...agg.perScenario].sort((a, b) => a.correctRate - b.correctRate).map((s) => ({ label: `${s.title} (${s.attempts})`, value: s.correctRate, color: s.isPhishing ? '#ef4444' : '#10b981' }))}
            valueSuffix="%"
            emptyText="No scenarios attempted yet"
          />
        </div>
      </div>

      <div className="panel mt-6 p-6">
        <h2 className="text-lg font-bold text-white">Badges earned</h2>
        <div className="mt-4">
          <BarList data={agg.challengesCompleted ? BADGES.map((b) => ({ label: b.name, value: agg.badgeCounts[b.id] ?? 0, color: b.color })) : []} emptyText="No badges earned yet" />
        </div>
      </div>
    </div>
  );
}
