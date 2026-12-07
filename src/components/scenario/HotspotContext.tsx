import { createContext, useContext } from 'react';
import type { Hotspot } from '../../types';

export type HotspotMode = 'view' | 'investigate' | 'reveal';

export interface HotspotCtx {
  mode: HotspotMode;
  hotspots: Record<string, Hotspot>;
  flagged: string[];
  active: string | null;
  onSelect: (id: string) => void;
}

export const HotspotContext = createContext<HotspotCtx>({ mode: 'view', hotspots: {}, flagged: [], active: null, onSelect: () => {} });
export const useHotspots = () => useContext(HotspotContext);
