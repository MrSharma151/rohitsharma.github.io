import type { ReactNode } from 'react';

const BARS = [300, 380, 220, 350, 270, 390, 310];
const SERVERS = [0, 1, 2, 3, 4, 5];
const NOISE =
  'M20 180 L40 90 L58 260 L78 110 L98 285 L118 80 L138 235 L158 130 L176 250 L196 140 L216 215 L236 155 L256 200 L276 166 L296 190 L316 175 L336 184 L356 180 H460';

/** One diagram per step of `process` in portfolio.ts, in order. Shapes use the card's text colour and `--accent`. */
const diagrams: ReactNode[] = [
  // Look before I touch: a lens reads down the log and stops on the odd line
  <>
    {BARS.map((width, row) => (
      <rect key={row} x="40" y={34 + row * 43} width={width} height="18" rx="9" className={row === 4 ? 'fill-accented' : 'fill-faint'} />
    ))}
    <g className="move-lens">
      <circle cx="250" cy="215" r="62" className="line" strokeWidth="10" />
      <path d="M295 260 L348 313" className="line" strokeWidth="16" strokeLinecap="round" />
    </g>
  </>,
  // Prove it somewhere safe: live traffic passes by while the new version shakes in its own box
  <>
    <path d="M10 70 H470" className="line-faint" strokeWidth="6" />
    <path d="M10 70 H470" className="line move-traffic" strokeWidth="16" strokeLinecap="round" strokeDasharray="0.1 57.4" />
    <rect x="120" y="140" width="240" height="190" rx="34" className="line" strokeWidth="6" strokeDasharray="16 14" />
    <rect x="190" y="185" width="100" height="100" rx="22" className="fill-accented move-shake" />
  </>,
  // Run old beside new: two lanes carry the same traffic, and the results keep matching
  <>
    {[100, 260].map((y) => (
      <g key={y}>
        <path d={`M10 ${y} H470`} className="line-faint" strokeWidth="6" />
        <path
          d={`M10 ${y} H470`}
          className={`move-traffic ${y === 260 ? 'line-accented' : 'line'}`}
          strokeWidth="38"
          strokeLinecap="round"
          strokeDasharray="0.1 114.9"
        />
      </g>
    ))}
    <g className="move-match">
      <circle cx="240" cy="180" r="44" className="fill-solid" />
      <path d="M222 170 H258 M222 190 H258" className="line-card" strokeWidth="8" strokeLinecap="round" />
    </g>
  </>,
  // Ship with a way back: servers switch over one at a time, then switch back
  <>
    {SERVERS.map((index) => {
      const [x, y] = [50 + (index % 3) * 136, 40 + Math.floor(index / 3) * 130];
      return (
        <g key={index}>
          <rect x={x} y={y} width="108" height="102" rx="22" className="line" strokeWidth="6" />
          <rect x={x} y={y} width="108" height="102" rx="22" className="fill-accented move-switch" style={{ animationDelay: `${index * 0.28}s` }} />
        </g>
      );
    })}
    <path d="M430 322 H70 m22 -20 l-22 20 l22 20" className="line move-back" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
  </>,
  // Leave it quieter: the noise settles into a flat line
  <>
    <path d="M20 320 H460" className="line-faint" strokeWidth="6" strokeLinecap="round" />
    <path d={NOISE} pathLength="1" className="line move-draw" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="460" cy="180" r="18" className="fill-accented move-pulse" />
  </>,
];

export const StepDiagram = ({ step }: { step: number }) => (
  <svg viewBox="0 0 480 360" aria-hidden="true" className="diagram w-full" fill="none">
    {diagrams[step]}
  </svg>
);
