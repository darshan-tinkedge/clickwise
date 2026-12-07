import { useMemo } from 'react';

/** Subtle animated cybersecurity background: grid, scan line, floating nodes and binary streams. */
export function CyberBackground({ intensity = 1 }: { intensity?: number }) {
  const nodes = useMemo(
    () => Array.from({ length: Math.round(22 * intensity) }, (_, i) => ({ id: i, x: Math.random() * 100, y: Math.random() * 100, d: 3 + Math.random() * 5, s: 1 + Math.random() * 2.5 })),
    [intensity],
  );
  const streams = useMemo(
    () => Array.from({ length: 7 }, (_, i) => ({ id: i, x: 6 + i * 14 + Math.random() * 6, delay: Math.random() * 8, dur: 12 + Math.random() * 10, text: Array.from({ length: 18 }, () => (Math.random() > 0.5 ? '1' : '0')).join('\n') })),
    [],
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="absolute inset-x-0 h-40 animate-scan bg-gradient-to-b from-transparent via-cyber-400/[0.06] to-transparent" />
      {streams.map((s) => (
        <pre
          key={s.id}
          className="absolute top-0 font-mono text-[10px] leading-[14px] text-cyber-400/15"
          style={{ left: `${s.x}%`, animation: `scan ${s.dur}s linear ${s.delay}s infinite` }}
        >
          {s.text}
        </pre>
      ))}
      <svg className="absolute inset-0 h-full w-full">
        {nodes.map((n, i) => {
          const next = nodes[(i + 3) % nodes.length];
          return <line key={`l${n.id}`} x1={`${n.x}%`} y1={`${n.y}%`} x2={`${next.x}%`} y2={`${next.y}%`} stroke="#2f6bff" strokeOpacity="0.07" />;
        })}
        {nodes.map((n) => (
          <circle key={n.id} cx={`${n.x}%`} cy={`${n.y}%`} r={n.s} fill="#22d3ee" opacity="0.35">
            <animate attributeName="opacity" values="0.1;0.6;0.1" dur={`${n.d}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </svg>
    </div>
  );
}
