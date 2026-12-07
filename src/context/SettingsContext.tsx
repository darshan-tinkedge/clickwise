import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { AppSettings, EngineConfig } from '../types';
import { getEngineConfig, getSettings, resetEngineConfig, saveEngineConfig, saveSettings } from '../services/storage';
import { DEFAULT_ENGINE_CONFIG, cloneConfig } from '../services/detection-engine';

interface SettingsCtx {
  settings: AppSettings;
  updateSettings: (patch: Partial<AppSettings>) => void;
  engineConfig: EngineConfig;
  updateEngineConfig: (c: EngineConfig) => void;
  resetEngine: () => void;
}

const Ctx = createContext<SettingsCtx | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(getSettings);
  const [engineConfig, setEngineConfig] = useState<EngineConfig>(getEngineConfig);

  useEffect(() => {
    document.documentElement.classList.toggle('exhibition', settings.exhibitionMode);
  }, [settings.exhibitionMode]);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      saveSettings(next);
      return next;
    });
  }, []);

  const updateEngineConfig = useCallback((c: EngineConfig) => {
    setEngineConfig(c);
    saveEngineConfig(c);
  }, []);

  const resetEngine = useCallback(() => {
    resetEngineConfig();
    setEngineConfig(cloneConfig(DEFAULT_ENGINE_CONFIG));
  }, []);

  const value = useMemo(() => ({ settings, updateSettings, engineConfig, updateEngineConfig, resetEngine }), [settings, updateSettings, engineConfig, updateEngineConfig, resetEngine]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSettings() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useSettings must be used inside SettingsProvider');
  return c;
}
