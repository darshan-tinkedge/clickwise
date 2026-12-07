import { AnimatePresence, motion } from 'framer-motion';
import { Lock, Maximize, Minimize, Menu, UserPlus, X } from 'lucide-react';
import { useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';
import { useFullscreen } from '../../hooks/useFullscreen';
import { useStoredData } from '../../hooks/useStoredData';
import { NAV_ITEMS } from '../../layouts/navigation';
import { clearActiveChallenge, getActiveChallenge } from '../../services/storage';
import { cx } from '../../utils/format';
import { Button } from '../ui/Button';
import { ConfirmDialog } from '../ui/ConfirmDialog';
import { Logo } from '../ui/Logo';
import { Pill } from '../ui/Pill';

export function AppLayout() {
  const { settings, updateSettings } = useSettings();
  const { isFull, toggle } = useFullscreen();
  const location = useLocation();
  const navigate = useNavigate();
  const active = useStoredData(getActiveChallenge);
  const [confirmNew, setConfirmNew] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const items = NAV_ITEMS.filter((n) => !settings.exhibitionMode || n.visitor);

  const startNewVisitor = () => {
    clearActiveChallenge();
    setConfirmNew(false);
    navigate('/challenge', { state: { fresh: Date.now() } });
  };

  const nav = (
    <nav className="flex flex-col gap-1">
      {items.map((n) => (
        <NavLink
          key={n.to}
          to={n.to}
          end={n.to === '/'}
          onClick={() => setMobileOpen(false)}
          className={({ isActive }) =>
            cx(
              'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.95rem] font-medium transition',
              isActive ? 'bg-gradient-to-r from-electric-500/25 to-cyber-500/10 text-white shadow-[inset_2px_0_0_#22d3ee]' : 'text-slate-400 hover:bg-white/[0.05] hover:text-white',
            )
          }
        >
          <n.icon size={19} className="shrink-0" />
          <span>{n.label}</span>
        </NavLink>
      ))}
    </nav>
  );

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-white/[0.06] bg-navy-900/70 p-4 backdrop-blur lg:flex">
        <button onClick={() => navigate('/')} className="mb-6 px-1 text-left" aria-label="CLICKWISE home">
          <Logo size={40} showTagline />
        </button>
        {nav}
        <div className="mt-auto space-y-3">
          {settings.exhibitionMode ? (
            <button onClick={() => setConfirmExit(true)} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-slate-500 hover:text-slate-300">
              <Lock size={14} /> Staff: exit exhibition mode
            </button>
          ) : (
            <div className="panel-soft p-3 text-xs text-slate-400">
              <div className="mb-1 font-semibold text-slate-300">Educational simulator</div>
              All scenarios are fictional. No real data is collected or sent anywhere.
            </div>
          )}
        </div>
      </aside>

      {/* Mobile nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div className="fixed inset-0 z-50 bg-black/70 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)}>
            <motion.div className="h-full w-72 bg-navy-900 p-4" initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }} onClick={(e) => e.stopPropagation()}>
              <div className="mb-6 flex items-center justify-between">
                <Logo size={34} />
                <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
                  <X />
                </button>
              </div>
              {nav}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-40 flex items-center gap-3 border-b border-white/[0.06] bg-navy-950/75 px-4 py-3 backdrop-blur md:px-6">
          <button className="lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <Menu />
          </button>
          <div className="lg:hidden">
            <Logo size={30} />
          </div>
          <div className="hidden items-center gap-2 md:flex">
            {settings.exhibitionMode && <Pill tone="cyan">EXHIBITION MODE</Pill>}
            {active ? (
              <Pill tone="green">
                Visitor: {active.nickname} · {active.answers.length}/{active.scenarioIds.length}
              </Pill>
            ) : (
              <Pill tone="slate">No active visitor</Pill>
            )}
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Button size="sm" variant="primary" icon={<UserPlus size={16} />} onClick={() => (active && active.answers.length > 0 ? setConfirmNew(true) : startNewVisitor())}>
              New Visitor
            </Button>
            <Button size="sm" variant="ghost" onClick={toggle} icon={isFull ? <Minimize size={16} /> : <Maximize size={16} />} aria-label="Toggle full screen">
              <span className="hidden sm:inline">{isFull ? 'Exit full screen' : 'Full screen'}</span>
            </Button>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 md:px-8 md:py-8">
          <AnimatePresence mode="wait">
            <motion.div key={location.pathname} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.22 }} className="mx-auto max-w-[1400px]">
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
        <footer className="border-t border-white/[0.05] px-6 py-3 text-center text-xs text-slate-500">
          CLICKWISE · Think Before You Click. Stay Ahead of Scams. · Educational simulation — all scenarios, names and domains are fictional.
        </footer>
      </div>

      <ConfirmDialog
        open={confirmNew}
        title="Start a new visitor?"
        message={`The current challenge for "${active?.nickname ?? ''}" is not finished and will be discarded.`}
        confirmLabel="Start new visitor"
        onConfirm={startNewVisitor}
        onCancel={() => setConfirmNew(false)}
      />
      <ConfirmDialog
        open={confirmExit}
        title="Exit exhibition mode?"
        message="This is for the presenting student or staff. Visitors should stay in exhibition mode."
        confirmLabel="Exit exhibition mode"
        onConfirm={() => {
          updateSettings({ exhibitionMode: false });
          setConfirmExit(false);
        }}
        onCancel={() => setConfirmExit(false)}
      />
    </div>
  );
}
