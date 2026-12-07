import { cx } from '../../utils/format';

/** CLICKWISE mark: a digital shield, a cursor and a click "ripple" — pure SVG. */
export function LogoMark({ size = 40, className, animated = false }: { size?: number; className?: string; animated?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} role="img" aria-label="CLICKWISE logo">
      <defs>
        <linearGradient id="cw-stroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7cf3ff" />
          <stop offset="0.5" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#2f6bff" />
        </linearGradient>
        <linearGradient id="cw-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d1b3d" />
          <stop offset="1" stopColor="#060d1f" />
        </linearGradient>
        <filter id="cw-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.6" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {/* Shield */}
      <path d="M32 3.5 9 12.2v16.6c0 14.6 9.8 25.9 23 31.7 13.2-5.8 23-17.1 23-31.7V12.2L32 3.5z" fill="url(#cw-fill)" stroke="url(#cw-stroke)" strokeWidth="3" strokeLinejoin="round" filter="url(#cw-glow)" />
      {/* Circuit traces */}
      <g stroke="#22d3ee" strokeOpacity="0.45" strokeWidth="1.4" fill="none" strokeLinecap="round">
        <path d="M16 20h6l3 3" />
        <path d="M48 20h-5l-3 3" />
        <path d="M16 34h4" />
        <path d="M48 36h-6" />
      </g>
      <g fill="#7cf3ff">
        <circle cx="16" cy="20" r="1.6" />
        <circle cx="48" cy="20" r="1.6" />
        <circle cx="16" cy="34" r="1.6" />
        <circle cx="48" cy="36" r="1.6" />
      </g>
      {/* Click ripple */}
      <circle cx="27" cy="22" r="6" fill="none" stroke="#2f6bff" strokeWidth="1.6" opacity="0.9">
        {animated && <animate attributeName="r" values="4;9;4" dur="2.4s" repeatCount="indefinite" />}
        {animated && <animate attributeName="opacity" values="0.9;0;0.9" dur="2.4s" repeatCount="indefinite" />}
      </circle>
      {/* Cursor */}
      <path d="M27 22v24l6.2-6 4.6 9.6 4.3-2-4.5-9.4H46L27 22z" fill="#ffffff" stroke="#060d1f" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ size = 40, showTagline = false, className }: { size?: number; showTagline?: boolean; className?: string }) {
  return (
    <div className={cx('flex items-center gap-3', className)}>
      <LogoMark size={size} />
      <div className="leading-tight">
        <div className="font-display font-bold tracking-[0.14em] text-white" style={{ fontSize: size * 0.48 }}>
          CLICK<span className="text-gradient">WISE</span>
        </div>
        {showTagline && <div className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-slate-400">AI-Powered Cyber Safety Simulator</div>}
      </div>
    </div>
  );
}
