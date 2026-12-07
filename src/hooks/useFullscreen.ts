import { useCallback, useEffect, useState } from 'react';

export function useFullscreen() {
  const [isFull, setIsFull] = useState<boolean>(!!document.fullscreenElement);
  useEffect(() => {
    const h = () => setIsFull(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', h);
    return () => document.removeEventListener('fullscreenchange', h);
  }, []);
  const toggle = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      /* fullscreen not allowed — ignore (F11 also works) */
    }
  }, []);
  return { isFull, toggle };
}
