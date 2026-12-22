import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { IMAGES } from '../config/business';

export function BeforeAfterSlider() {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  };

  return (
    <section className="relative bg-[#F5F1E8] py-20 text-[#141414] sm:py-28">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] text-[#624936]">
              Conceptual Visualisation
            </p>
            <h2
              className="mt-2 font-serif font-medium leading-[1.08] text-[#141414]"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.4rem)' }}
            >
              See the Possibilities. Experience the Difference.
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#624936]">
            Drag the divider across to compare a raw unfinished apartment shell against a completed luxury living concept. Illustrative visualisation only.
          </p>
        </div>

        <div
          ref={containerRef}
          className="relative aspect-[16/9] w-full cursor-ew-resize select-none overflow-hidden border border-[#624936]/25 bg-[#141414] touch-none"
          onPointerDown={(e) => {
            draggingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (!draggingRef.current) return;
            updateFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          onPointerCancel={() => {
            draggingRef.current = false;
          }}
        >
          {/* After (Right/Full Layer) */}
          <img
            src={IMAGES.afterRoom}
            alt="After conceptual luxury interior transformation"
            referrerPolicy="no-referrer"
            draggable={false}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />

          {/* Before (Clipped Left Layer) */}
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <img
              src={IMAGES.beforeRoom}
              alt="Before unfinished bare concrete apartment shell"
              referrerPolicy="no-referrer"
              draggable={false}
              className="h-full w-full object-cover"
            />
            {/* Subtle architectural blueprint measurement overlay on raw side */}
            <div className="blueprint-grid absolute inset-0 opacity-35" />
          </div>

          {/* Labels */}
          <div className="pointer-events-none absolute left-4 top-4 bg-[#141414]/88 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#F5F1E8]">
            BEFORE · RAW SHELL
          </div>
          <div className="pointer-events-none absolute right-4 top-4 bg-[#C6A477] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#141414]">
            AFTER · CONCEPT
          </div>

          {/* Vertical architectural dimension tick bottom */}
          <div className="pointer-events-none absolute inset-x-6 bottom-4 hidden items-center justify-between text-[11px] tabular-nums tracking-[0.18em] text-[#F5F1E8]/85 sm:flex">
            <span>UNFINISHED CONCRETE · 0%</span>
            <span className="bg-[#141414]/75 px-2 py-0.5">
              {Math.round(position)}% SPLIT
            </span>
            <span>COMPLETED CONCEPT · 100%</span>
          </div>

          {/* Draggable Vertical Handle */}
          <div
            className="pointer-events-none absolute inset-y-0 w-px bg-[#C6A477]"
            style={{ left: `${position}%` }}
          >
            <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#C6A477] bg-[#141414] text-[#C6A477] shadow-lg">
              <MoveHorizontal className="h-4 w-4" />
            </div>
          </div>

          {/* Accessible range input synced with slider */}
          <input
            type="range"
            min={4}
            max={96}
            value={Math.round(position)}
            onChange={(e) => setPosition(Number(e.target.value))}
            aria-label="Compare before and after conceptual room transformation"
            className="sr-only"
          />
        </div>
      </div>
    </section>
  );
}
