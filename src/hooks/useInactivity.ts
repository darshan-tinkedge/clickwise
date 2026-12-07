import { useEffect, useRef, useState } from 'react';

/**
 * Tracks user activity. After `timeoutSec` seconds without input, `idle` becomes true.
 * `reset()` marks the user as active again.
 */
export function useInactivity(timeoutSec: number, enabled: boolean) {
  const [idle, setIdle] = useState(false);
  const last = useRef(Date.now());

  useEffect(() => {
    if (!enabled) {
      setIdle(false);
      return;
    }
    const mark = () => {
      last.current = Date.now();
    };
    mark(); // start counting from when the guard is (re)enabled
    setIdle(false);
    const events = ['mousemove', 'mousedown', 'keydown', 'touchstart', 'wheel', 'scroll'];
    events.forEach((e) => window.addEventListener(e, mark, { passive: true }));
    const timer = window.setInterval(() => {
      if (Date.now() - last.current > timeoutSec * 1000) setIdle(true);
    }, 1000);
    return () => {
      events.forEach((e) => window.removeEventListener(e, mark));
      window.clearInterval(timer);
    };
  }, [timeoutSec, enabled]);

  const reset = () => {
    last.current = Date.now();
    setIdle(false);
  };
  return { idle, reset };
}
