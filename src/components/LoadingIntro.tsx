import { useEffect, useState } from 'react';
import { MonogramLogo } from './MonogramLogo';

interface LoadingIntroProps {
  onComplete: () => void;
}

export function LoadingIntro({ onComplete }: LoadingIntroProps) {
  const [progress, setProgress] = useState(12);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 950;
    let raf = 0;

    const step = (now: number) => {
      const ratio = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 2.5);
      setProgress(Math.round(12 + eased * 88));
      if (ratio < 1) {
        raf = requestAnimationFrame(step);
      } else {
        setFadingOut(true);
        window.setTimeout(onComplete, 420);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#141414] transition-opacity duration-500 ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-label="Loading Viveks Interior Designer"
    >
      <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-60" />

      {/* Animated fine blueprint hairlines */}
      <div className="pointer-events-none absolute inset-x-10 top-1/2 h-px -translate-y-24 bg-gradient-to-r from-transparent via-[#C6A477]/25 to-transparent" />
      <div className="pointer-events-none absolute inset-x-10 top-1/2 h-px translate-y-28 bg-gradient-to-r from-transparent via-[#C6A477]/25 to-transparent" />

      <div className="relative z-10 flex flex-col items-center gap-6 px-6 text-center">
        <MonogramLogo className="h-20 w-20" animated />

        <div className="space-y-1.5">
          <div className="font-serif text-3xl tracking-[0.28em] text-[#F5F1E8]">
            VIVEKS
          </div>
          <div className="text-[11px] font-medium tracking-[0.34em] text-[#C6A477]">
            INTERIOR DESIGNER
          </div>
        </div>

        <div className="mt-2 w-48">
          <div className="h-px w-full overflow-hidden bg-[#F5F1E8]/15">
            <div
              className="h-full bg-[#C6A477] transition-[width] duration-100 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2 text-[11px] tabular-nums tracking-[0.18em] text-[#D8CBB8]/65">
            {progress}%
          </div>
        </div>
      </div>
    </div>
  );
}
