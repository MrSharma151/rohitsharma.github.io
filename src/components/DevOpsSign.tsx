import { useEffect, useRef } from 'react';
import { createInfinity } from '@/lib/infinity';

/** The DevOps infinity loop, as a polished 3D ribbon. */
export const DevOpsSign = ({ className }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const sign = createInfinity(canvasRef.current);
    return () => sign.destroy();
  }, []);

  return <canvas ref={canvasRef} role="img" aria-label="DevOps infinity loop" className={`block ${className ?? ''}`} />;
};
