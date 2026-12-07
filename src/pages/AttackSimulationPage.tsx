import { AnimatePresence, motion } from 'framer-motion';
import { AlertOctagon, ArrowRight, Building2, CheckCircle2, ChevronLeft, IndianRupee, KeyRound, MessageSquare, MonitorPlay, RotateCcw, ShieldCheck, Skull, Smartphone, User } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PhoneFrame } from '../components/scenario/PhoneFrame';
import { WebsiteView } from '../components/scenario/WebsiteView';
import { Button } from '../components/ui/Button';
import { PageHeader } from '../components/ui/PageHeader';
import { ATTACK_DEFENCES, ATTACK_FAKE_PAGE, ATTACK_RED_FLAGS, ATTACK_SMS } from '../data/attackDemo';
import { addActivity, bumpCounter } from '../services/storage';
import { cx } from '../utils/format';

const STEPS = ['SMS arrives', 'Open link', 'Fake login page', 'Credentials stolen', 'Account takeover', 'Warning', 'How to stay safe'];

export default function AttackSimulationPage() {
  const [step, setStep] = useState(0);
  const [ignored, setIgnored] = useState(false);
  const navigate = useNavigate();

  const go = (s: number) => {
    setStep(s);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (step === 6) {
      bumpCounter('attackDemos');
      addActivity({ type: 'attack-demo', text: 'A visitor completed the simulated phishing attack demo' });
    }
  }, [step]);

  return (
    <div>
      <PageHeader
        eyebrow="100% simulated · nothing leaves this laptop"
        title="Simulated Phishing Attack"
        subtitle="See, step by step, how a single click on a fake link can lead to an account takeover — and how to stop it."
        icon={<MonitorPlay size={24} />}
        actions={
          <Button icon={<RotateCcw size={16} />} onClick={() => { setIgnored(false); go(0); }}>
            Restart demo
          </Button>
        }
      />

      {/* Stepper */}
      <div className="panel mb-6 flex gap-1 overflow-x-auto p-2">
        {STEPS.map((s, i) => (
          <div key={s} className={cx('flex min-w-[110px] flex-1 items-center gap-2 rounded-xl px-3 py-2 text-sm', i === step ? 'bg-cyber-400/15 text-white' : i < step ? 'text-safe-400' : 'text-slate-500')}>
            <span className={cx('grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold', i === step ? 'bg-cyber-400 text-navy-950' : i < step ? 'bg-safe-500/20' : 'bg-white/5')}>{i < step ? '✓' : i + 1}</span>
            <span className="truncate">{s}</span>
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}>
          {step === 0 && <StepSms onOpen={() => go(1)} onIgnore={() => setIgnored(true)} ignored={ignored} />}
          {step === 1 && <StepOpening onDone={() => go(2)} />}
          {step === 2 && <StepFakePage onSubmit={() => go(3)} />}
          {step === 3 && <StepStolen onNext={() => go(4)} />}
          {step === 4 && <StepTakeover onNext={() => go(5)} />}
          {step === 5 && <StepWarning onNext={() => go(6)} />}
          {step === 6 && <StepLessons onRestart={() => { setIgnored(false); go(0); }} onChallenge={() => navigate('/challenge')} />}
        </motion.div>
      </AnimatePresence>

      {step > 0 && step < 6 && (
        <div className="mt-6">
          <Button variant="ghost" icon={<ChevronLeft size={16} />} onClick={() => go(step - 1)}>
            Back
          </Button>
        </div>
      )}
    </div>
  );
}

function Explain({ title, children, tone = 'cyan' }: { title: string; children: React.ReactNode; tone?: 'cyan' | 'red' | 'yellow' }) {
  const c = { cyan: 'border-cyber-400/30 bg-cyber-400/5', red: 'border-danger-500/40 bg-danger-500/10', yellow: 'border-warn-400/40 bg-warn-400/10' }[tone];
  return (
    <div className={cx('rounded-2xl border p-6', c)}>
      <h2 className="text-2xl font-bold text-white">{title}</h2>
      <div className="mt-3 space-y-3 text-lg text-slate-300">{children}</div>
    </div>
  );
}

function StepSms({ onOpen, onIgnore, ignored }: { onOpen: () => void; onIgnore: () => void; ignored: boolean }) {
  return (
    <div className="grid items-center gap-8 lg:grid-cols-2">
      <PhoneFrame>
        <div className="px-4 py-6">
          <div className="text-center font-display text-5xl font-light text-white">9:41</div>
          <div className="text-center text-sm text-slate-400">Monday</div>
          <motion.div initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6, type: 'spring' }} className="mt-8 rounded-2xl bg-white/10 p-4 backdrop-blur">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <MessageSquare size={14} /> MESSAGES · now
            </div>
            <div className="mt-1 font-semibold text-white">{ATTACK_SMS.sender}</div>
            <p className="mt-1 text-sm text-slate-200">{ATTACK_SMS.text}</p>
          </motion.div>
        </div>
      </PhoneFrame>
      <div className="space-y-4">
        <Explain title="Step 1 · A message arrives">
          <p>Priya gets this SMS late in the evening. It says her bank account will be blocked in 30 minutes unless she verifies it.</p>
          <p className="text-base text-slate-400">Everything here is fictional — Unity Bank does not exist and the link cannot open anywhere.</p>
        </Explain>
        <div className="flex flex-wrap gap-3">
          <Button variant="danger" size="lg" icon={<ArrowRight size={20} />} onClick={onOpen}>
            Open the link (simulated)
          </Button>
          <Button variant="success" size="lg" icon={<ShieldCheck size={20} />} onClick={onIgnore}>
            Ignore & check the official app
          </Button>
        </div>
        {ignored && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-xl border border-safe-500/40 bg-safe-500/10 p-4">
            <p className="font-semibold text-safe-400">Excellent choice! That is exactly the right thing to do.</p>
            <p className="mt-1 text-slate-300">Now let's see what would happen to someone who clicks…</p>
            <Button className="mt-3" variant="primary" onClick={onOpen} icon={<ArrowRight size={18} />}>
              Continue the demo
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function StepOpening({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2600);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <div className="panel grid min-h-[380px] place-items-center p-10 text-center">
      <div>
        <motion.div className="mx-auto h-16 w-16 rounded-full border-4 border-cyber-400/20 border-t-cyber-400" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }} />
        <h2 className="mt-6 text-2xl font-bold text-white">Opening the link…</h2>
        <p className="mt-2 font-mono text-slate-400">{ATTACK_SMS.text.split(': ').pop()}</p>
        <p className="mt-4 text-slate-400">The link actually leads to a server controlled by the attacker — not the bank.</p>
        <Button className="mt-6" onClick={onDone}>
          Skip
        </Button>
      </div>
    </div>
  );
}

function StepFakePage({ onSubmit }: { onSubmit: () => void }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
      <WebsiteView c={ATTACK_FAKE_PAGE} onSubmit={onSubmit} />
      <div className="space-y-4">
        <Explain title="Step 2 · A fake login page">
          <p>The page looks like a bank: logo, colours, a login form. But look at the address bar — it is <b className="text-white">not</b> the bank's website.</p>
          <p>The form already contains <b className="text-white">fictional sample details</b>. CLICKWISE never lets anyone type real passwords.</p>
        </Explain>
        <Button variant="danger" size="lg" onClick={onSubmit} icon={<KeyRound size={20} />}>
          Press "Sign in" to see what happens
        </Button>
      </div>
    </div>
  );
}

/** Three-node flow: victim → attacker server → bank, with animated packets. */
function FlowDiagram({ phase }: { phase: 'steal' | 'takeover' }) {
  const nodes = [
    { icon: Smartphone, label: 'Victim\'s phone', sub: 'Priya', color: '#22d3ee' },
    { icon: Skull, label: 'Attacker server', sub: 'fake website', color: '#ef4444' },
    { icon: Building2, label: 'Real bank', sub: 'unitybank.example', color: '#4d8dff' },
  ];
  return (
    <div className="relative grid grid-cols-3 items-center gap-4 py-6">
      {nodes.map((n) => (
        <div key={n.label} className="relative z-10 flex flex-col items-center text-center">
          <div className="grid h-20 w-20 place-items-center rounded-2xl border-2" style={{ borderColor: n.color, background: `${n.color}18`, boxShadow: `0 0 30px -8px ${n.color}` }}>
            <n.icon size={36} style={{ color: n.color }} />
          </div>
          <div className="mt-2 font-semibold text-white">{n.label}</div>
          <div className="text-xs text-slate-400">{n.sub}</div>
        </div>
      ))}
      <div className="absolute left-[16%] right-[16%] top-[calc(1.5rem+40px)] h-0.5 bg-gradient-to-r from-cyber-400/40 via-danger-500/40 to-electric-400/40" />
      {phase === 'steal' &&
        [0, 1, 2].map((i) => (
          <motion.div key={i} className="absolute top-[calc(1.5rem+28px)] z-20 flex items-center gap-1 rounded-md bg-danger-500 px-2 py-1 text-[10px] font-bold text-white" initial={{ left: '14%', opacity: 0 }} animate={{ left: '44%', opacity: [0, 1, 1, 0] }} transition={{ duration: 1.6, delay: i * 0.6, repeat: Infinity, repeatDelay: 0.6 }}>
            <KeyRound size={10} /> ID+PASS
          </motion.div>
        ))}
      {phase === 'takeover' && (
        <>
          <motion.div className="absolute top-[calc(1.5rem+28px)] z-20 rounded-md bg-danger-500 px-2 py-1 text-[10px] font-bold text-white" initial={{ left: '46%' }} animate={{ left: ['46%', '78%'], opacity: [0, 1, 0] }} transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 0.8 }}>
            LOGIN AS PRIYA
          </motion.div>
          <motion.div className="absolute top-[calc(1.5rem+56px)] z-20 flex items-center gap-1 rounded-md bg-warn-400 px-2 py-1 text-[10px] font-bold text-navy-950" initial={{ left: '78%' }} animate={{ left: ['78%', '46%'], opacity: [0, 1, 0] }} transition={{ duration: 1.6, delay: 0.9, repeat: Infinity, repeatDelay: 0.8 }}>
            <IndianRupee size={10} /> MONEY
          </motion.div>
        </>
      )}
    </div>
  );
}

function StepStolen({ onNext }: { onNext: () => void }) {
  const [lines, setLines] = useState(0);
  const log = ['[23:14:02] New visitor from SMS campaign #2041', '[23:14:19] Form submitted', '      customer_id = demo_user_01   (sample)', '      password    = ●●●●●●●●●●     (sample)', '[23:14:19] Credentials saved ✔', '[23:14:20] Redirecting victim to "Please wait…" page'];
  useEffect(() => {
    if (lines >= log.length) return;
    const t = setTimeout(() => setLines((l) => l + 1), 550);
    return () => clearTimeout(t);
  }, [lines, log.length]);
  return (
    <div className="space-y-6">
      <div className="panel p-6">
        <FlowDiagram phase="steal" />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-danger-500/30 bg-black/60">
          <div className="flex items-center gap-2 border-b border-danger-500/30 bg-danger-500/10 px-4 py-2 font-mono text-xs text-danger-400">
            <Skull size={14} /> attacker-console (simulation)
          </div>
          <pre className="min-h-[200px] p-4 font-mono text-sm leading-relaxed text-green-400">{log.slice(0, lines).join('\n')}{lines < log.length && <span className="animate-pulse">▋</span>}</pre>
        </div>
        <Explain title="Step 3 · The details are stolen" tone="red">
          <p>The moment "Sign in" is pressed, the Customer ID and password go straight to the <b className="text-danger-400">attacker</b> — not to the bank.</p>
          <p>The victim sees a harmless "Please wait…" screen and suspects nothing.</p>
          <Button variant="primary" onClick={onNext} icon={<ArrowRight size={18} />}>
            What does the attacker do next?
          </Button>
        </Explain>
      </div>
    </div>
  );
}

function StepTakeover({ onNext }: { onNext: () => void }) {
  const [stage, setStage] = useState(0);
  useEffect(() => {
    if (stage >= 3) return;
    const t = setTimeout(() => setStage((s) => s + 1), 1500);
    return () => clearTimeout(t);
  }, [stage]);
  const items = [
    { icon: User, text: 'Attacker logs in to the REAL bank using the stolen ID and password.' },
    { icon: MessageSquare, text: 'The bank sends an OTP to Priya\'s phone. The fake page asks her: "Enter the OTP to finish verification".' },
    { icon: KeyRound, text: 'Priya types the OTP into the fake page — the attacker uses it to approve a transfer.' },
    { icon: IndianRupee, text: '₹49,999 (fictional) is transferred out of the account within seconds.' },
  ];
  return (
    <div className="space-y-6">
      <div className="panel p-6">
        <FlowDiagram phase="takeover" />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <ol className="space-y-3">
          {items.map((it, i) => (
            <motion.li key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: i <= stage ? 1 : 0.25, x: 0 }} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <it.icon className={i <= stage ? 'shrink-0 text-danger-400' : 'shrink-0 text-slate-600'} size={22} />
              <span className="text-slate-200">{it.text}</span>
            </motion.li>
          ))}
        </ol>
        <Explain title="Step 4 · Account takeover" tone="red">
          <p>This is why scammers want both your <b className="text-white">password</b> and your <b className="text-white">OTP</b>. Together they unlock everything.</p>
          <p>The whole attack can take less than two minutes.</p>
          <Button variant="primary" onClick={onNext} icon={<ArrowRight size={18} />}>
            Continue
          </Button>
        </Explain>
      </div>
    </div>
  );
}

function StepWarning({ onNext }: { onNext: () => void }) {
  return (
    <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="relative overflow-hidden rounded-3xl border-2 border-danger-500 bg-gradient-to-b from-danger-600/30 to-navy-900 p-10 text-center shadow-glow-red">
      <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.4 }}>
        <AlertOctagon size={88} className="mx-auto text-danger-400" />
      </motion.div>
      <h2 className="mt-4 font-display text-4xl font-bold text-white md:text-5xl">YOU'VE BEEN PHISHED!</h2>
      <p className="mt-2 text-lg text-danger-400">(in this simulation)</p>
      <div className="mx-auto mt-8 grid max-w-3xl gap-4 md:grid-cols-3">
        {[
          ['Login details', 'stolen'],
          ['OTP', 'misused'],
          ['₹49,999', 'transferred (fictional)'],
        ].map(([a, b]) => (
          <div key={a} className="rounded-2xl border border-danger-500/40 bg-black/30 p-4">
            <div className="font-display text-2xl font-bold text-white">{a}</div>
            <div className="text-danger-400">{b}</div>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-6 max-w-2xl text-slate-300">It all started with one click on a link in a scary message. The good news: every step could have been stopped.</p>
      <Button className="mt-6" variant="success" size="lg" onClick={onNext} icon={<ShieldCheck size={20} />}>
        Learn how to stop this attack
      </Button>
    </motion.div>
  );
}

function StepLessons({ onRestart, onChallenge }: { onRestart: () => void; onChallenge: () => void }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="panel p-6">
        <h2 className="text-2xl font-bold text-white">Red flags in this attack</h2>
        <ul className="mt-4 space-y-3">
          {ATTACK_RED_FLAGS.map((f, i) => (
            <motion.li key={f.title} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex gap-3 rounded-xl bg-danger-500/[0.07] p-3">
              <AlertOctagon size={20} className="mt-0.5 shrink-0 text-danger-400" />
              <div>
                <div className="font-semibold text-white">{f.title}</div>
                <div className="text-sm text-slate-300">{f.text}</div>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
      <div className="panel p-6">
        <h2 className="text-2xl font-bold text-white">How to recognise & avoid it</h2>
        <ul className="mt-4 space-y-3">
          {ATTACK_DEFENCES.map((d, i) => (
            <motion.li key={d} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex gap-3 rounded-xl bg-safe-500/[0.07] p-3">
              <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-safe-400" />
              <span className="text-slate-200">{d}</span>
            </motion.li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="primary" onClick={onChallenge} icon={<ArrowRight size={18} />}>
            Test yourself in the Cyber Challenge
          </Button>
          <Button onClick={onRestart} icon={<RotateCcw size={16} />}>
            Watch again
          </Button>
        </div>
      </div>
    </div>
  );
}
