import { useEffect, useRef, useState } from 'react';
import { MapPin, Phone } from 'lucide-react';
import { BUSINESS_CONFIG, IMAGES, PHONE_LINK } from '../config/business';

export function AboutSection() {
  const lineRef = useRef<HTMLDivElement | null>(null);
  const [lineScale, setLineScale] = useState(0.25);

  useEffect(() => {
    const el = lineRef.current;
    if (!el) return;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      const ratio = 1 - Math.max(0, Math.min(1, (rect.top - viewH * 0.15) / (viewH * 0.75)));
      setLineScale(0.18 + ratio * 0.82);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="about"
      className="blueprint-grid-light relative overflow-hidden bg-[#F5F1E8] py-20 text-[#141414] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Scroll-linked decorative architectural line */}
        <div ref={lineRef} className="mb-14 flex items-center gap-4">
          <span className="text-xs font-medium tracking-[0.24em] text-[#624936]">
            About Our Studio
          </span>
          <div className="h-px flex-1 overflow-hidden bg-[#624936]/15">
            <div
              className="h-full origin-left bg-[#C6A477] transition-transform duration-150"
              style={{ transform: `scaleX(${lineScale})` }}
            />
          </div>
          <span className="text-[11px] tracking-[0.18em] text-[#624936]/75">
            Safilguda · Malkajgiri
          </span>
        </div>

        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Copy */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <h2
                className="font-serif font-medium leading-[1.08] text-[#141414]"
                style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.6rem)' }}
              >
                Designing Spaces That Feel Like Home
              </h2>

              <p className="mt-7 text-base leading-[1.75] text-[#3a322c]">
                Viveks Interior Designer is an interior design business located in Malkajgiri, Hyderabad. Our design philosophy is centred on creating spaces that balance aesthetics, comfort and functionality.
              </p>

              <p className="mt-4 text-base leading-[1.75] text-[#3a322c]">
                We believe every space has its own personality. Let us explore design possibilities that reflect your lifestyle, preferences and vision.
              </p>
            </div>

            {/* Verified Location & Contact */}
            <div className="mt-10 border-t border-[#624936]/20 pt-7 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9D7D52]" />
                <div className="text-sm leading-relaxed text-[#3a322c]">
                  <div className="font-semibold text-[#141414]">{BUSINESS_CONFIG.name}</div>
                  {BUSINESS_CONFIG.addressLines.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#9D7D52]" />
                <a
                  href={PHONE_LINK}
                  className="text-sm font-semibold tabular-nums text-[#141414] transition-colors hover:text-[#9D7D52]"
                >
                  {BUSINESS_CONFIG.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Layered Architectural Photography */}
          <div className="relative lg:col-span-7">
            <div className="grid h-full grid-cols-12 gap-4 sm:gap-6">
              <div className="col-span-8 overflow-hidden bg-[#D8CBB8]">
                <img
                  src={IMAGES.diningOffice}
                  alt="Conceptual dining and wall panelling design showcasing warm walnut and marble harmony"
                  referrerPolicy="no-referrer"
                  className="h-full min-h-[320px] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="col-span-4 flex flex-col gap-4 sm:gap-6">
                <div className="flex-1 overflow-hidden bg-[#D8CBB8]">
                  <img
                    src={IMAGES.masterBedroom}
                    alt="Conceptual calm bedroom design with warm timber slat wall and brass lighting"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                  />
                </div>
                <div className="bg-[#141414] p-5 text-[#F5F1E8]">
                  <p className="font-serif text-xl italic text-[#D9BE98]">
                    Thoughtfully Designed.
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#D8CBB8]/80">
                    Serving Malkajgiri, Safilguda, Secunderabad &amp; Hyderabad.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
