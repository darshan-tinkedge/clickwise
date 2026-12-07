import { motion } from 'framer-motion';
import { BookOpen, Crosshair, LayoutDashboard, Maximize, MonitorPlay, Presentation, ScanSearch, ShieldCheck, Trophy, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { CyberBackground } from '../components/ui/CyberBackground';
import { LogoMark } from '../components/ui/Logo';
import { useSettings } from '../context/SettingsContext';
import { useFullscreen } from '../hooks/useFullscreen';
import { useStoredData } from '../hooks/useStoredData';
import { clearActiveChallenge, getResults } from '../services/storage';

const MAIN_ACTIONS = [
  { label: 'START CYBER CHALLENGE', desc: 'Become a Cyber Detective · ~3 minutes', icon: Crosshair, to: '/challenge', primary: true },
  { label: 'ANALYSE MESSAGE OR LINK', desc: 'Check a suspicious SMS, email or URL', icon: ScanSearch, to: '/analyzer' },
  { label: 'LEARN CYBER SAFETY', desc: '10 short lessons with real-life tips', icon: BookOpen, to: '/academy' },
  { label: 'VIEW LEADERBOARD', desc: 'See today\'s top Cyber Detectives', icon: Trophy, to: '/leaderboard' },
];

export default function WelcomePage() {
  const navigate = useNavigate();
  const { settings } = useSettings();
  const { isFull, toggle } = useFullscreen();
  const results = useStoredData(getResults);
  const threats = results.reduce((a, r) => a + r.answers.filter((x) => x.isPhishing && x.correct).length, 0);

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      <CyberBackground />
      <div className="absolute left-1/2 top-[-20%] h-[700px] w-[900px] -translate-x-1/2 rounded-full bg-electric-500/10 blur-3xl" />

      {/* Top strip */}
      <div className="relative z-10 flex items-center justify-between px-6 py-4 text-sm text-slate-400">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-safe-400 opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-safe-400" />
          </span>
          Simulator online · works fully offline
        </div>
        <div className="flex items-center gap-2">
          {!settings.exhibitionMode && (
            <>
              <Button size="sm" variant="ghost" icon={<LayoutDashboard size={16} />} onClick={() => navigate('/dashboard')}>
                Dashboard
              </Button>
              <Button size="sm" variant="ghost" icon={<Presentation size={16} />} onClick={() => navigate('/presenter')}>
                Presenter Mode
              </Button>
            </>
          )}
          <Button size="sm" variant="ghost" icon={<Maximize size={16} />} onClick={toggle}>
            {isFull ? 'Exit full screen' : 'Full screen'}
          </Button>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-6 pb-10 text-center">
        <motion.div initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 120, damping: 14 }} className="relative mb-4">
          <div className="absolute inset-0 animate-pulse-ring rounded-full border-2 border-cyber-400/40" />
          <div className="animate-float">
            <LogoMark size={104} animated />
          </div>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="font-display text-6xl font-bold tracking-[0.12em] text-white md:text-7xl">
          CLICK<span className="text-gradient">WISE</span>
        </motion.h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-3 text-sm font-semibold uppercase tracking-[0.35em] text-cyber-300 md:text-base">
          AI-Powered Cyber Safety Simulator
        </motion.div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }} className="mt-4 font-display text-2xl font-medium text-white md:text-3xl">
          “Think Before You Click. Stay Ahead of Scams.”
        </motion.p>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">
          Every day, people receive fake messages, suspicious links and misleading offers. Can you identify them before it's too late? Become a{' '}
          <span className="font-semibold text-cyber-300">Cyber Detective</span> and test your skills.
        </motion.p>

        <div className="mt-8 grid w-full max-w-5xl gap-4 md:grid-cols-3">
          {MAIN_ACTIONS.map((a, i) => (
            <motion.button
              key={a.to}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.08 }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                if (a.to === '/challenge') clearActiveChallenge();
                navigate(a.to);
              }}
              className={
                a.primary
                  ? 'group relative flex items-center gap-5 overflow-hidden rounded-2xl bg-gradient-to-r from-electric-500 to-cyber-500 p-6 text-left shadow-glow-blue md:col-span-3 md:p-6'
                  : 'group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-left backdrop-blur transition hover:border-cyber-400/50 hover:bg-white/[0.07]'
              }
            >
              {a.primary && <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />}
              <div className={a.primary ? 'grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white/20 text-white' : 'grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-cyber-400/10 text-cyber-300'}>
                <a.icon size={a.primary ? 34 : 24} />
              </div>
              <div>
                <div className={a.primary ? 'font-display text-2xl font-bold tracking-wide text-white md:text-3xl' : 'font-display text-lg font-bold tracking-wide text-white'}>{a.label}</div>
                <div className={a.primary ? 'text-white/85' : 'text-sm text-slate-400'}>{a.desc}</div>
              </div>
            </motion.button>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <Button variant="ghost" icon={<MonitorPlay size={18} />} onClick={() => navigate('/attack-demo')}>
            Watch a simulated phishing attack
          </Button>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="mt-4 flex flex-wrap justify-center gap-6 text-sm text-slate-400">
          <span className="flex items-center gap-2">
            <Users size={16} className="text-cyber-300" /> {results.length} visitor{results.length === 1 ? '' : 's'} tested so far
          </span>
          <span className="flex items-center gap-2">
            <ShieldCheck size={16} className="text-safe-400" /> {threats} scams caught
          </span>
        </motion.div>
      </div>
      <div className="relative z-10 pb-4 text-center text-xs text-slate-500">Educational simulation · all scams shown are fictional · no personal data leaves this laptop</div>
    </div>
  );
}
