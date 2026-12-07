import { Flag } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Segment } from '../../types';
import { cx } from '../../utils/format';
import { useHotspots } from './HotspotContext';

/** Wraps any content as an inspectable hotspot (if `id` is set). */
export function Hot({ id, children, className, block = false }: { id?: string; children: ReactNode; className?: string; block?: boolean }) {
  const { mode, hotspots, flagged, active, onSelect } = useHotspots();
  if (!id || !hotspots[id] || mode === 'view') return <span className={className}>{children}</span>;
  const h = hotspots[id];
  const isFlagged = flagged.includes(id);
  const Tag = block ? 'div' : 'span';
  const cls =
    mode === 'investigate'
      ? cx('hotspot-investigate', isFlagged && 'hotspot-flagged', active === id && 'ring-2 ring-cyber-300')
      : cx(h.suspicious ? 'hotspot-bad' : 'hotspot-good', 'cursor-pointer', active === id && 'ring-2 ring-white/70');
  return (
    <Tag
      role="button"
      tabIndex={0}
      aria-pressed={mode === 'investigate' ? isFlagged : undefined}
      aria-label={`Inspect: ${h.label}`}
      className={cx(cls, block && 'block', className)}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(id);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(id);
        }
      }}
    >
      {children}
      {mode === 'investigate' && isFlagged && <Flag size={12} className="ml-1 inline -translate-y-px text-warn-400" />}
    </Tag>
  );
}

export function SegmentText({ segments }: { segments: Segment[] }) {
  return (
    <>
      {segments.map((s, i) =>
        s.hotspot ? (
          <Hot key={i} id={s.hotspot}>
            {s.text}
          </Hot>
        ) : (
          <span key={i}>{s.text}</span>
        ),
      )}
    </>
  );
}
