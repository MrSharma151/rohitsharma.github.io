import { useEffect, useRef, useState } from 'react';
import { createInfinity, type GameState } from '@/lib/infinity';

const BLEED = 1.4;

const message = (state: GameState | undefined) => {
  if (state?.phase === 'down') return 'You took it down. Give it a second.';
  if (state?.phase === 'back') return "And it's back. Go again?";
  if (state && state.running < state.total) return `${state.running} of ${state.total} pieces still running`;
  return 'Break every piece before it repairs itself.';
};

/** The infinity loop as a small game: visitors knock pieces out while it keeps repairing itself. */
export const BreakTheLoop = ({ className }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const loop = useRef<ReturnType<typeof createInfinity>>();
  const [state, setState] = useState<GameState>();

  useEffect(() => {
    if (!canvasRef.current) return;
    const instance = createInfinity(canvasRef.current, { bleed: BLEED, onChange: setState });
    loop.current = instance;
    return () => instance.destroy();
  }, []);

  return (
    <div>
      {/* The canvas reaches past its slot, so flying pieces have room. BLEED must match these insets. */}
      <div className={`relative ${className ?? ''}`}>
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="DevOps infinity loop"
          className="absolute left-[-20%] top-[-20%] h-[140%] w-[140%] touch-manipulation"
        />
      </div>
      <div className="relative flex flex-wrap items-center justify-center gap-x-4 gap-y-2 motion-reduce:hidden">
        <button
          type="button"
          onClick={() => loop.current?.breakSome()}
          className="rounded-full bg-ember px-5 py-2.5 font-semibold text-ink transition-colors hover:bg-white"
        >
          Break it
        </button>
        <p className="tabular-nums text-white/75" aria-live={state?.phase === 'playing' ? 'off' : 'polite'}>
          {message(state)}
        </p>
      </div>
    </div>
  );
};
