import { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { IMAGES } from '../config/business';
import { HeroIsometricShowcase } from './HeroIsometricShowcase';

interface HeroSceneProps {
  onDiscussClick: () => void;
  onExploreClick: () => void;
}

const HERO_REEL_SLIDES = [
  {
    src: IMAGES.heroLiving,
    label: 'Living Lounge',
  },
  {
    src: IMAGES.masterBedroom,
    label: 'Fluted Suite',
  },
  {
    src: IMAGES.afterRoom,
    label: 'Cove Living',
  },
  {
    src: IMAGES.diningOffice,
    label: 'Dining Suite',
  },
];

export function HeroScene({ onDiscussClick, onExploreClick }: HeroSceneProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_REEL_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#141414]"
    >
      {/* Full-bleed cinematic architectural photo reel with slow Ken Burns motion */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {HERO_REEL_SLIDES.map((slide, idx) => {
          const isActive = idx === activeSlide;
          return (
            <img
              key={slide.src}
              src={slide.src}
              alt=""
              referrerPolicy="no-referrer"
              className={`hero-ken-burns absolute inset-0 h-full w-full object-cover transition-opacity duration-[1800ms] ease-in-out ${
                isActive ? 'opacity-90' : 'opacity-0'
              }`}
            />
          );
        })}
      </div>

      {/* Measured contrast scrim: rich left readability, open glowing room across right & center */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#141414]/88 via-[#141414]/52 to-[#141414]/38" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#141414]/65 via-transparent to-[#141414]/82" />

      {/* Subtle architectural blueprint overlay */}
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none absolute inset-0 opacity-20"
      />

      {/* Split Editorial + Interactive Isometric 3D Cutaway Layout */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 pb-24 pt-24 sm:px-6 md:pb-12 lg:px-10 lg:pb-8 lg:pt-20">
        <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-9">
          {/* Left: Brand Headline & CTAs */}
          <div className="lg:col-span-5">
            <p className="mb-3.5 text-[11px] font-medium tracking-[0.22em] text-[#D9BE98] drop-shadow-sm sm:text-xs">
              Malkajgiri · Hyderabad · Interior Design Concept Studio
            </p>

            <h1
              className="font-serif font-medium leading-[1.03] text-[#F5F1E8] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.65rem)' }}
            >
              Your Space.
              <br />
              Your Story.
              <br />
              <span className="italic text-[#D9BE98]">Our Design.</span>
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#F5F1E8]/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)] sm:mt-5 sm:text-base">
              Discover thoughtfully designed interiors that bring beauty, comfort and personality into your everyday life.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
              <button
                type="button"
                onClick={onDiscussClick}
                className="cursor-pointer whitespace-nowrap bg-[#C6A477] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#141414] shadow-lg transition-colors hover:bg-[#D9BE98] sm:px-7 sm:py-3.5"
              >
                Discuss Your Project
              </button>
              <button
                type="button"
                onClick={onExploreClick}
                className="cursor-pointer whitespace-nowrap border border-[#F5F1E8]/45 bg-[#141414]/65 px-6 py-3 text-xs font-medium tracking-[0.14em] text-[#F5F1E8] transition-colors hover:border-[#C6A477] hover:bg-[#141414]/85 hover:text-[#C6A477] sm:px-7 sm:py-3.5"
              >
                Explore Designs
              </button>
            </div>

            <div className="mt-7 hidden flex-wrap items-center justify-between gap-4 border-t border-[#F5F1E8]/20 pt-4 lg:flex">
              <button
                type="button"
                onClick={onExploreClick}
                className="group inline-flex cursor-pointer items-center gap-3 text-xs tracking-[0.2em] text-[#F5F1E8]/85 transition-colors hover:text-[#C6A477]"
              >
                <span className="flex h-8 w-8 items-center justify-center border border-[#C6A477]/70 bg-[#141414]/50 text-[#C6A477] transition-transform duration-300 group-hover:translate-y-0.5">
                  <ArrowDown className="h-3.5 w-3.5" />
                </span>
                Explore Full 3D Experience
              </button>

              {/* Minimal Scene Reel Selector */}
              <div className="flex items-center gap-2" role="group" aria-label="Background interior scene">
                {HERO_REEL_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.label}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Show ${slide.label} background`}
                    title={slide.label}
                    className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                      idx === activeSlide
                        ? 'w-6 bg-[#C6A477]'
                        : 'w-2 bg-[#F5F1E8]/45 hover:bg-[#F5F1E8]/80'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right: Interactive Framed 3D Isometric Interior Cutaway Card */}
          <div className="w-full min-w-0 lg:col-span-7">
            <HeroIsometricShowcase onViewExperience={onExploreClick} />
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1">
              <p className="text-[11px] tracking-wide text-[#F5F1E8]/80 drop-shadow-sm">
                Illustrative 3D Cutaway Concept — Click parts, slide doors, or drag 360°
              </p>
              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex cursor-pointer items-center gap-2 text-[11px] tracking-[0.16em] text-[#D9BE98] transition-colors hover:text-[#F5F1E8] lg:hidden"
              >
                Full 3D Experience
                <ArrowDown className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
