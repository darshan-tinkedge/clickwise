import type { Segment } from '../../types';

/** Plain text segment. */
export const t = (text: string): Segment => ({ text });
/** Inspectable (clickable) segment linked to a hotspot id. */
export const h = (text: string, hotspot: string): Segment => ({ text, hotspot });
