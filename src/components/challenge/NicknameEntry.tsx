import { motion } from 'framer-motion';
import { Crosshair, Dices, Flag, Search, ShieldAlert, ShieldCheck, Timer } from 'lucide-react';
import { useState } from 'react';
import { POINTS, sanitiseNickname } from '../../services/scoring';
import { Button } from '../ui/Button';

const ADJ = ['Swift', 'Sharp', 'Cyber', 'Brave', 'Clever', 'Alert', 'Smart', 'Bold'];
const NOUN = ['Falcon', 'Shield', 'Tiger', 'Owl', 'Hawk', 'Panther', 'Lynx', 'Comet'];
const randomName = () => `${ADJ[Math.floor(Math.random() * ADJ.length)]}${NOUN[Math.floor(Math.random() * NOUN.length)]}${Math.floor(Math.random() * 90 + 10)}`;

export function NicknameEntry({ count, onStart }: { count: number; onStart: (nickname: string) => void }) {
  const [name, setName] = useState('');
  const clean = sanitiseNickname(name);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
      <motion.div className="panel relative overflow-hidden p-8" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyber-400/10 blur-3xl" />
        <div className="label-caps">Cyber Challenge · Visitor Registration</div>
        <h1 className="mt-2 text-4xl font-bold text-white">Become a Cyber Detective</h1>
        <p className="mt-3 text-lg text-slate-300">
          You will investigate <b className="text-white">{count} messages</b>. Some are scams — some are genuine. Decide which is which!
        </p>
        <form
          className="mt-8"
          onSubmit={(e) => {
            e.preventDefault();
            if (clean) onStart(clean);
          }}
        >
          <label htmlFor="nick" className="mb-2 block font-semibold text-slate-200">
            Choose a nickname <span className="font-normal text-slate-400">(no real names needed)</span>
          </label>
          <div className="flex gap-2">
            <input
              id="nick"
              autoFocus
              autoComplete="off"
              maxLength={18}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. CyberFalcon42"
              className="min-w-0 flex-1 rounded-xl border border-white/15 bg-navy-950/70 px-4 py-3.5 text-lg text-white placeholder:text-slate-500 focus:border-cyber-400 focus:outline-none"
            />
            <Button size="lg" onClick={() => setName(randomName())} icon={<Dices size={20} />} aria-label="Random nickname">
              <span className="hidden sm:inline">Random</span>
            </Button>
          </div>
          <p className="mt-2 text-xs text-slate-500">Only your nickname and score are saved on this laptop for the leaderboard.</p>
          <Button type="submit" variant="primary" size="xl" className="mt-6 w-full" disabled={!clean} icon={<Crosshair size={24} />}>
            START CHALLENGE
          </Button>
        </form>
      </motion.div>

      <motion.div className="panel p-8" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <h2 className="text-xl font-bold text-white">How it works</h2>
        <ol className="mt-4 space-y-4 text-slate-300">
          <li className="flex gap-3">
            <ShieldCheck className="mt-0.5 shrink-0 text-safe-400" size={22} />
            <span>
              <b className="text-white">TRUST THIS MESSAGE</b> if you think it is genuine.
            </span>
          </li>
          <li className="flex gap-3">
            <ShieldAlert className="mt-0.5 shrink-0 text-danger-400" size={22} />
            <span>
              <b className="text-white">REPORT AS PHISHING</b> if you think it is a scam.
            </span>
          </li>
          <li className="flex gap-3">
            <Search className="mt-0.5 shrink-0 text-cyber-300" size={22} />
            <span>
              <b className="text-white">INVESTIGATE FURTHER</b> to inspect the sender, links and details, and{' '}
              <Flag size={14} className="inline text-warn-400" /> flag warning signs before deciding.
            </span>
          </li>
          <li className="flex gap-3">
            <Timer className="mt-0.5 shrink-0 text-electric-400" size={22} />
            <span>Takes about 2–4 minutes. Read the situation card for each message!</span>
          </li>
        </ol>
        <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div className="label-caps mb-2">Points</div>
          <ul className="space-y-1.5 text-sm text-slate-300">
            <li className="flex justify-between"><span>Correct scam report</span><b className="text-safe-400">+{POINTS.correctPhishing}</b></li>
            <li className="flex justify-between"><span>Correctly trusting a genuine message</span><b className="text-safe-400">+{POINTS.correctGenuine}</b></li>
            <li className="flex justify-between"><span>Each real warning sign you flag</span><b className="text-safe-400">+{POINTS.warningSign}</b></li>
            <li className="flex justify-between"><span>Investigating before a correct decision</span><b className="text-safe-400">+{POINTS.investigation}</b></li>
          </ul>
        </div>
      </motion.div>
    </div>
  );
}
