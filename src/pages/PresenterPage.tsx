import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowRight, BookOpen, Bot, ChevronLeft, ChevronRight, Cpu, Crosshair, Database, Lock, Mail, Maximize, MessageSquare, MonitorPlay, Presentation, ScanSearch, ShieldCheck, Trophy } from 'lucide-react';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { BadgeIcon } from '../components/ui/BadgeIcon';
import { Button } from '../components/ui/Button';
import { LogoMark } from '../components/ui/Logo';
import { RiskGauge } from '../components/ui/RiskGauge';
import { useSettings } from '../context/SettingsContext';
import { BADGES } from '../data/badges';
import { ALL_SCENARIOS } from '../data/scenarios';
import { SAMPLE_MESSAGES } from '../data/samples';
import { useFullscreen } from '../hooks/useFullscreen';
import { analyseMessage, INDICATOR_ORDER } from '../services/detection-engine';
import { CATEGORY_INFO, INDICATOR_EXPLANATIONS } from '../services/explanations';
import { POINTS } from '../services/scoring';
import { cx } from '../utils/format';

interface Slide {
  title: string;
  body: ReactNode;
}

function Box({ icon, title, sub, color = '#22d3ee' }: { icon: ReactNode; title: string; sub?: string; color?: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border bg-white/[0.03] p-3" style={{ borderColor: `${color}55` }}>
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg" style={{ background: `${color}22`, color }}>
        {icon}
      </div>
      <div>
        <div className="font-semibold text-white">{title}</div>
        {sub && <div className="text-sm text-slate-400">{sub}</div>}
      </div>
    </div>
  );
}

export default function PresenterPage() {
  const { engineConfig } = useSettings();
  const { isFull, toggle } = useFullscreen();
  const [i, setI] = useState(0);
  const sample = SAMPLE_MESSAGES[0];
  const example = useMemo(() => analyseMessage(sample.text, { inputType: sample.inputType, sender: sample.sender, config: engineConfig }), [engineConfig, sample]);
  const phishCount = ALL_SCENARIOS.filter((s) => s.isPhishing).length;

  const slides: Slide[] = [
    {
      title: 'CLICKWISE',
      body: (
        <div className="flex flex-col items-center text-center">
          <LogoMark size={140} animated />
          <h2 className="mt-6 font-display text-6xl font-bold tracking-[0.12em] text-white">
            CLICK<span className="text-gradient">WISE</span>
          </h2>
          <div className="mt-2 text-lg font-semibold uppercase tracking-[0.3em] text-cyber-300">AI-Powered Cyber Safety Simulator</div>
          <p className="mt-6 font-display text-3xl text-white">"Think Before You Click. Stay Ahead of Scams."</p>
          <p className="mt-6 max-w-3xl text-xl text-slate-300">An interactive simulator that lets visitors experience fictional scams safely, learn the warning signs and practise making the right decision.</p>
        </div>
      ),
    },
    {
      title: 'What is phishing?',
      body: (
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4 text-2xl leading-relaxed text-slate-200">
            <p>
              <b className="text-cyber-300">Phishing</b> is a trick where a criminal pretends to be someone you trust — a bank, school, company or friend — to steal passwords, OTPs, money or personal data.
            </p>
            <p>It works by attacking <b className="text-white">people</b>, not computers: using fear, greed, urgency or kindness. This is called <b className="text-cyber-300">social engineering</b>.</p>
          </div>
          <div className="grid gap-3">
            <Box icon={<MessageSquare />} title="Smishing" sub="Fake SMS — parcel fees, KYC, prizes" />
            <Box icon={<Mail />} title="Email phishing" sub="Fake notices, attachments, scholarships" color="#4d8dff" />
            <Box icon={<ScanSearch />} title="Fake websites" sub="Look-alike login pages" color="#facc15" />
            <Box icon={<ShieldCheck />} title="UPI scams" sub="Collect requests — 'enter PIN to receive'" color="#10b981" />
            <Box icon={<Crosshair />} title="Impersonation" sub="'Friend' with a new number needs money" color="#ef4444" />
          </div>
        </div>
      ),
    },
    {
      title: 'How CLICKWISE works',
      body: (
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <div className="label-caps mb-3">Visitor experience</div>
            <div className="space-y-2">
              <Box icon={<Crosshair />} title="Cyber Challenge" sub={`${ALL_SCENARIOS.length} fictional scenarios (${phishCount} scams, ${ALL_SCENARIOS.length - phishCount} genuine)`} />
              <ArrowDown className="mx-auto text-slate-600" />
              <Box icon={<Cpu />} title="Decision & scoring engine" sub="Trust · Report · Investigate → instant feedback" color="#4d8dff" />
              <ArrowDown className="mx-auto text-slate-600" />
              <Box icon={<Trophy />} title="Badges & leaderboard" sub="Stored only in this browser" color="#facc15" />
            </div>
          </div>
          <div>
            <div className="label-caps mb-3">Threat Analyzer pipeline</div>
            <div className="space-y-2">
              <Box icon={<MessageSquare />} title="1. Input (untrusted text)" sub="SMS · email · URL · chat — never opened or saved" color="#94a3b8" />
              <ArrowDown className="mx-auto text-slate-600" />
              <Box icon={<ScanSearch />} title="2. 12 rule-based indicators" sub="Patterns, keyword lists, URL & domain checks" />
              <ArrowDown className="mx-auto text-slate-600" />
              <Box icon={<Cpu />} title="3. Weighted risk score (0–100)" sub="Transparent formula + thresholds" color="#facc15" />
              <ArrowDown className="mx-auto text-slate-600" />
              <Box icon={<BookOpen />} title="4. Explanation engine" sub="Technical finding → student-friendly language" color="#10b981" />
            </div>
          </div>
          <p className="text-lg text-slate-400 lg:col-span-2">
            Built with React + TypeScript. Everything runs offline in the browser — no server, no API key, no data sent anywhere.
          </p>
        </div>
      ),
    },
    {
      title: 'How the detection engine calculates risk',
      body: (
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_auto]">
          <div className="space-y-5 text-xl text-slate-200">
            <div className="rounded-2xl border border-cyber-400/30 bg-navy-950/70 p-5 font-mono text-lg leading-loose">
              <div>
                points(indicator) = weight <span className="text-slate-500">if strong evidence</span>
              </div>
              <div>
                points(indicator) = weight × {engineConfig.singleEvidenceFactor} <span className="text-slate-500">if only weak evidence</span>
              </div>
              <div>
                bonus = {engineConfig.combination.bonus} <span className="text-slate-500">if ≥ {engineConfig.combination.minIndicators} different indicators</span>
              </div>
              <div className="text-cyber-300">risk = min(100, Σ points + bonus)</div>
            </div>
            <div className="flex flex-wrap gap-3 text-base">
              <span className="rounded-xl bg-safe-500/15 px-4 py-2 font-semibold text-safe-400">LOW RISK 0–{engineConfig.thresholds.suspicious - 1}</span>
              <span className="rounded-xl bg-warn-400/15 px-4 py-2 font-semibold text-warn-400">SUSPICIOUS {engineConfig.thresholds.suspicious}–{engineConfig.thresholds.phishing - 1}</span>
              <span className="rounded-xl bg-danger-500/15 px-4 py-2 font-semibold text-danger-400">POTENTIAL PHISHING {engineConfig.thresholds.phishing}–100</span>
            </div>
            <div>
              <div className="label-caps mb-2">Live example: "{sample.label}"</div>
              <table className="w-full text-base">
                <tbody>
                  {example.indicators.map((x) => (
                    <tr key={x.id} className="border-b border-white/5">
                      <td className="py-1">{x.name}</td>
                      <td className="py-1 text-right font-mono text-slate-400">{x.strength}</td>
                      <td className="py-1 text-right font-mono text-white">+{x.points}</td>
                    </tr>
                  ))}
                  {example.combinationBonus > 0 && (
                    <tr>
                      <td className="py-1">Combination bonus</td>
                      <td />
                      <td className="py-1 text-right font-mono text-white">+{example.combinationBonus}</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <p className="text-base text-slate-400">A low score never means "guaranteed safe" — it means no common warning signs were found.</p>
          </div>
          <RiskGauge score={example.score} category={example.category} label={CATEGORY_INFO[example.category].label} />
        </div>
      ),
    },
    {
      title: 'How each indicator is evaluated',
      body: (
        <div className="overflow-hidden rounded-2xl border border-white/10">
          <table className="w-full text-left text-[0.95rem]">
            <thead className="bg-white/[0.04] text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-4 py-2">Indicator</th>
                <th className="px-4 py-2 text-right">Weight</th>
                <th className="px-4 py-2">What the rules look for</th>
              </tr>
            </thead>
            <tbody>
              {INDICATOR_ORDER.map((id) => (
                <tr key={id} className="border-t border-white/5 align-top">
                  <td className="px-4 py-2 font-semibold text-white">{engineConfig.indicators[id].name}</td>
                  <td className="px-4 py-2 text-right font-mono text-cyber-300">{engineConfig.indicators[id].enabled ? engineConfig.indicators[id].weight : 'off'}</td>
                  <td className="px-4 py-2 text-slate-300">{INDICATOR_EXPLANATIONS[id].looksFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ),
    },
    {
      title: 'How visitor scoring works',
      body: (
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-3 text-xl">
            {[
              ['Correct phishing identification (Report)', POINTS.correctPhishing],
              ['Correct genuine-message identification (Trust)', POINTS.correctGenuine],
              ['Each real warning sign flagged while investigating', POINTS.warningSign],
              ['Investigating before a correct decision', POINTS.investigation],
            ].map(([l, p]) => (
              <div key={l} className="flex items-center justify-between rounded-xl bg-white/[0.04] px-5 py-3">
                <span className="text-slate-200">{l}</span>
                <span className="font-display text-2xl font-bold text-safe-400">+{p}</span>
              </div>
            ))}
            <p className="text-lg text-slate-400">Accuracy = correct decisions ÷ total decisions. The answer is never revealed before the visitor decides. About ⅔ of each visitor's messages are scams and ⅓ are genuine — so "report everything" does not work!</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {BADGES.map((b) => (
              <div key={b.id} className="flex items-center gap-3 rounded-xl bg-white/[0.03] p-3">
                <BadgeIcon badge={b} size={44} />
                <div>
                  <div className="font-semibold text-white">{b.name}</div>
                  <div className="text-sm text-slate-400">{b.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: 'How the simulated attack works',
      body: (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-center gap-2 text-lg">
            {['Fake SMS', 'Visitor opens link', 'Fake login page', 'Details sent to attacker', 'Attacker logs in + OTP', 'Money stolen', 'Warning & lessons'].map((s, idx, arr) => (
              <span key={s} className="flex items-center gap-2">
                <span className={cx('rounded-xl border px-4 py-2', idx >= 3 && idx <= 5 ? 'border-danger-500/50 bg-danger-500/10 text-danger-400' : 'border-cyber-400/40 bg-cyber-400/10 text-white')}>{s}</span>
                {idx < arr.length - 1 && <ArrowRight className="text-slate-600" />}
              </span>
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <Box icon={<Lock />} title="No real phishing" sub="Every page is drawn inside CLICKWISE; links can never open." color="#10b981" />
            <Box icon={<ShieldCheck />} title="No real credentials" sub="Fields are read-only with fictional sample values." color="#10b981" />
            <Box icon={<Database />} title="Nothing transmitted" sub="The 'attacker console' is an animation, not a server." color="#10b981" />
          </div>
          <p className="text-xl text-slate-300">
            <MonitorPlay className="mr-2 inline text-cyber-300" />
            The goal: show visitors <b className="text-white">why</b> the password + OTP combination is so dangerous, and that every step could have been stopped.
          </p>
        </div>
      ),
    },
    {
      title: 'Is this "AI"? — Honest answer',
      body: (
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4 text-xl text-slate-200">
            <p>
              Version 1 uses a <b className="text-cyber-300">transparent rule-based detection engine</b> and a <b className="text-cyber-300">template-based explanation engine</b>. It is <b className="text-white">not</b> a machine-learning model, and CLICKWISE never claims it is.
            </p>
            <p>Why rules first? They are explainable, work offline, need no API key and every score can be checked by hand.</p>
            <p>
              The explanation module uses a plug-in interface (<span className="font-mono text-cyber-300">ExplanationProvider</span>), so a future AI/NLP model could add smarter explanations — while the app keeps working without it.
            </p>
          </div>
          <div className="space-y-2">
            <Box icon={<Cpu />} title="Rule engine (today)" sub="Decides the score — fully transparent" />
            <ArrowDown className="mx-auto text-slate-600" />
            <Box icon={<BookOpen />} title="LocalExplanationProvider (today)" sub="Offline, hand-written explanations" color="#10b981" />
            <ArrowDown className="mx-auto text-slate-600" />
            <Box icon={<Bot />} title="Optional AI provider (future)" sub="Receives only redacted indicators; falls back to local" color="#a78bfa" />
          </div>
        </div>
      ),
    },
    {
      title: 'Safety & privacy by design',
      body: (
        <div className="grid gap-3 text-lg md:grid-cols-2">
          {[
            'All scam content is fictional; domains use the reserved ".example" ending.',
            'No real passwords, OTPs or banking details are ever collected.',
            'Pasted analyser text is never saved — only anonymous scores and indicator names.',
            'User input is treated as untrusted text and safely escaped; URLs are never opened.',
            'No data is transmitted: no server, no analytics, no tracking.',
            'Visitors need only a nickname — no real names or contact details.',
            'Reporting guidance uses official Government of India channels (1930, cybercrime.gov.in).',
            'Exhibition Mode auto-resets after inactivity so the next visitor starts fresh.',
          ].map((t) => (
            <div key={t} className="flex items-start gap-3 rounded-xl bg-safe-500/[0.07] p-4">
              <ShieldCheck className="mt-0.5 shrink-0 text-safe-400" />
              <span className="text-slate-200">{t}</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'Key takeaway',
      body: (
        <div className="flex flex-col items-center text-center">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              ['STOP', 'Don\'t react to urgency or excitement.', '#ef4444'],
              ['THINK', 'Did I expect this? Who really sent it?', '#facc15'],
              ['VERIFY', 'Use the official app or website — never the link.', '#10b981'],
            ].map(([a, b, c]) => (
              <div key={a} className="rounded-3xl border p-8" style={{ borderColor: `${c}66`, background: `${c}12` }}>
                <div className="font-display text-5xl font-bold" style={{ color: c }}>
                  {a}
                </div>
                <p className="mt-3 text-xl text-slate-200">{b}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 font-display text-3xl text-white">Never share OTPs, PINs or passwords. You never need a PIN to receive money.</p>
          <p className="mt-4 text-xl text-slate-400">Lost money to fraud? Call 1930 · cybercrime.gov.in</p>
        </div>
      ),
    },
  ];

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') setI((x) => Math.min(slides.length - 1, x + 1));
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') setI((x) => Math.max(0, x - 1));
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [slides.length]);

  const s = slides[i];
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-cyber-300">
          <Presentation size={20} /> <span className="label-caps">Presenter Mode · for the presenting student</span>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Button size="sm" variant="ghost" icon={<Maximize size={15} />} onClick={toggle}>
            {isFull ? 'Exit full screen' : 'Full screen'}
          </Button>
          <span className="text-sm text-slate-400">Use ← → keys</span>
        </div>
      </div>
      <div className="mb-4 flex flex-wrap gap-1.5">
        {slides.map((sl, idx) => (
          <button key={sl.title} onClick={() => setI(idx)} className={cx('rounded-lg px-3 py-1.5 text-xs font-semibold transition', idx === i ? 'bg-cyber-400/20 text-white' : 'bg-white/[0.03] text-slate-400 hover:text-white')}>
            {idx + 1}. {sl.title}
          </button>
        ))}
      </div>
      <div className="panel relative min-h-[560px] overflow-hidden p-8 md:p-12">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" />
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25 }} className="relative">
            {i > 0 && <h1 className="mb-8 text-4xl font-bold text-white">{s.title}</h1>}
            {s.body}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <Button icon={<ChevronLeft size={18} />} onClick={() => setI((x) => Math.max(0, x - 1))} disabled={i === 0}>
          Previous
        </Button>
        <span className="font-mono text-slate-400">
          {i + 1} / {slides.length}
        </span>
        <Button variant="primary" onClick={() => setI((x) => Math.min(slides.length - 1, x + 1))} disabled={i === slides.length - 1}>
          Next <ChevronRight size={18} />
        </Button>
      </div>
    </div>
  );
}
