'use client';

import { useEffect, useRef } from 'react';

export function Horizon() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const motion = matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
    let dispose: (() => void) | undefined;
    let cancelled = false;
    let first = true;

    async function update() {
      dispose?.();
      dispose = undefined;
      if (!motion.matches) return;
      try {
        const { animate } = await import('@/lib/horizon');
        if (cancelled || !motion.matches || dispose) return;
        dispose = animate(canvas, first);
        first = false;
      } catch {
        // The CSS poster remains visible if the chunk or WebGL is unavailable.
        canvas.hidden = true;
      }
    }

    update();
    motion.addEventListener('change', update);
    return () => {
      cancelled = true;
      motion.removeEventListener('change', update);
      dispose?.();
    };
  }, []);

  return <canvas ref={ref} hidden aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />;
}
