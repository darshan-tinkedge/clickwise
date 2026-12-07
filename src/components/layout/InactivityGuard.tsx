import { AnimatePresence, motion } from 'framer-motion';
import { Hand } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';
import { useInactivity } from '../../hooks/useInactivity';
import { clearActiveChallenge, getActiveChallenge } from '../../services/storage';
import { Button } from '../ui/Button';

const COUNTDOWN = 10;

/** Exhibition Mode: after inactivity, ask "Still there?" then reset to the welcome screen. */
export function InactivityGuard() {
  const { settings } = useSettings();
  const location = useLocation();
  const navigate = useNavigate();
  const { idle, reset } = useInactivity(settings.inactivitySeconds, settings.exhibitionMode);
  const [left, setLeft] = useState(COUNTDOWN);
  const relevant = idle && (location.pathname !== '/' || getActiveChallenge() !== null);

  useEffect(() => {
    if (!relevant) {
      setLeft(COUNTDOWN);
      return;
    }
    const t = window.setInterval(() => setLeft((l) => l - 1), 1000);
    return () => window.clearInterval(t);
  }, [relevant]);

  useEffect(() => {
    if (relevant && left <= 0) {
      clearActiveChallenge();
      reset();
      navigate('/');
    }
  }, [left, relevant, navigate, reset]);

  return (
    <AnimatePresence>
      {relevant && left > 0 && (
        <motion.div className="fixed inset-0 z-[90] grid place-items-center bg-navy-950/85 p-6 backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={reset}>
          <motion.div className="panel max-w-lg p-8 text-center" initial={{ scale: 0.95 }} animate={{ scale: 1 }}>
            <Hand className="mx-auto mb-3 text-cyber-300" size={48} />
            <h2 className="text-3xl font-bold text-white">Are you still there?</h2>
            <p className="mt-2 text-slate-300">CLICKWISE will return to the welcome screen for the next visitor in</p>
            <div className="my-4 font-display text-7xl font-bold text-gradient">{left}</div>
            <Button variant="primary" size="lg" onClick={reset}>
              I'm still here — continue
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
