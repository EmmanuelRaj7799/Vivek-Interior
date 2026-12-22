import { useEffect, useRef, useState } from 'react';
import { PROCESS_STEPS } from '../config/business';

export function DesignProcess() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0.15);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      const ratio = 1 - Math.max(0, Math.min(1, (rect.top - viewH * 0.1) / (viewH * 0.85)));
      setProgress(ratio);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="blueprint-grid-light relative bg-[#F5F1E8] py-20 text-[#141414] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] text-[#624936]">
              Proposed Customer Journey
            </p>
            <h2
              className="mt-2 font-serif font-medium leading-[1.08] text-[#141414]"
              style={{ fontSize: 'clamp(2.15rem, 4vw, 3.4rem)' }}
            >
              Our Design Process
            </h2>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-[#624936]">
            Proposed 5-step workflow subject to confirmation of project scope during consultation.
          </p>
        </div>

        {/* Desktop Connecting Blueprint Line */}
        <div className="relative">
          <div className="pointer-events-none absolute left-0 right-0 top-7 hidden h-px bg-[#624936]/18 lg:block">
            <div
              className="h-full origin-left bg-[#C6A477] transition-transform duration-150"
              style={{ transform: `scaleX(${Math.max(0.12, progress)})` }}
            />
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {PROCESS_STEPS.map((step, idx) => {
              const reached = progress >= idx / PROCESS_STEPS.length;
              return (
                <div key={step.number} className="relative flex flex-col">
                  <div
                    className={`relative z-10 mb-6 flex h-14 w-14 items-center justify-center border font-serif text-xl tabular-nums transition-colors duration-300 ${
                      reached
                        ? 'border-[#C6A477] bg-[#141414] text-[#C6A477]'
                        : 'border-[#624936]/30 bg-[#F5F1E8] text-[#624936]'
                    }`}
                  >
                    {step.number}
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-[#141414]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#3a322c]">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
