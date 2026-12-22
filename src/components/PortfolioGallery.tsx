import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  DESIGN_INSPIRATIONS,
  type InspirationItem,
  type PortfolioCategory,
} from '../config/business';

const CATEGORIES: PortfolioCategory[] = [
  'All Designs',
  'Living Rooms',
  'Kitchens',
  'Bedrooms',
  'Commercial Spaces',
  'Luxury Interiors',
];

export function PortfolioGallery() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All Designs');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === 'All Designs'
      ? DESIGN_INSPIRATIONS
      : DESIGN_INSPIRATIONS.filter((item) => item.category === activeCategory);

  const currentLightbox: InspirationItem | null =
    lightboxIndex !== null && filtered[lightboxIndex] ? filtered[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((i) => (i === null ? null : (i + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filtered.length]);

  const touchStartX = { current: 0 };

  return (
    <section
      id="portfolio"
      className="relative bg-[#141414] py-20 text-[#F5F1E8] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#F5F1E8]/12 pb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] text-[#C6A477]">
              Conceptual Gallery
            </p>
            <h2
              className="mt-2 font-serif font-medium leading-[1.08] text-[#F5F1E8]"
              style={{ fontSize: 'clamp(2.15rem, 4.2vw, 3.5rem)' }}
            >
              Design Inspirations
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#D8CBB8]">
              Curated conceptual interior imagery illustrating potential material palettes, lighting layers, and spatial layouts. Verified completed project photographs from the Google Business Profile can be added in the site configuration before launch.
            </p>
          </div>
        </div>

        {/* Interactive Category Filter Buttons */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null);
              }}
              className={`cursor-pointer whitespace-nowrap px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                activeCategory === cat
                  ? 'bg-[#C6A477] text-[#141414]'
                  : 'border border-[#F5F1E8]/15 text-[#D8CBB8] hover:border-[#C6A477]/60 hover:text-[#F5F1E8]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry-Inspired Editorial Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => (
            <div
              key={item.id}
              className={`group flex flex-col border border-[#F5F1E8]/10 bg-[#1B1917] transition-colors hover:border-[#C6A477]/50 ${
                idx === 0 && filtered.length >= 4 ? 'md:col-span-2' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden bg-[#221F1C] text-left"
              >
                <img
                  src={item.image}
                  alt={`${item.title} — ${item.subtitle}`}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414]/70 via-transparent to-transparent" />
              </button>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="text-[11px] tracking-wide text-[#C6A477]">
                    {item.category} · Conceptual Visualisation
                  </div>
                  <h3 className="mt-1.5 font-serif text-2xl text-[#F5F1E8]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#D8CBB8]/80">
                    {item.materialNotes}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#F5F1E8]/10 pt-4">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="cursor-pointer text-xs font-medium text-[#D8CBB8] underline underline-offset-4 transition-colors hover:text-[#C6A477]"
                  >
                    View Larger
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Viveks Interior Designer, I liked the "${item.title}" design inspiration (${item.category}) and would like to discuss a similar concept.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#25D366] transition-colors hover:text-[#F5F1E8]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Enquire
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full-Screen Lightbox */}
      {currentLightbox && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentLightbox.title}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#0d0c0b]/96 p-4 sm:p-8"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            if (dx > 50) {
              setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
            } else if (dx < -50) {
              setLightboxIndex((lightboxIndex + 1) % filtered.length);
            }
          }}
        >
          <div className="mb-4 flex w-full max-w-5xl items-center justify-between">
            <div className="text-xs tracking-[0.16em] text-[#C6A477]">
              {currentLightbox.category} · Conceptual Inspiration ({lightboxIndex + 1} / {filtered.length})
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[#F5F1E8]/20 text-[#F5F1E8] hover:border-[#C6A477] hover:text-[#C6A477]"
              aria-label="Close gallery lightbox"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex w-full max-w-5xl items-center justify-center">
            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length)
              }
              className="absolute left-2 z-10 flex h-11 w-11 cursor-pointer items-center justify-center bg-[#141414]/85 border border-[#F5F1E8]/20 text-[#F5F1E8] hover:border-[#C6A477] hover:text-[#C6A477] sm:-left-14"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <img
              src={currentLightbox.image}
              alt={currentLightbox.title}
              referrerPolicy="no-referrer"
              className="max-h-[68vh] w-full object-contain border border-[#C6A477]/25"
            />

            <button
              type="button"
              onClick={() => setLightboxIndex((lightboxIndex + 1) % filtered.length)}
              className="absolute right-2 z-10 flex h-11 w-11 cursor-pointer items-center justify-center bg-[#141414]/85 border border-[#F5F1E8]/20 text-[#F5F1E8] hover:border-[#C6A477] hover:text-[#C6A477] sm:-right-14"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-5 flex w-full max-w-5xl flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-serif text-2xl text-[#F5F1E8]">{currentLightbox.title}</h3>
              <p className="mt-1 text-xs text-[#D8CBB8]">{currentLightbox.materialNotes}</p>
            </div>
            <a
              href={buildWhatsAppUrl(
                `Hello Viveks Interior Designer, I would like to enquire about the "${currentLightbox.title}" design concept.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#C6A477] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#141414] hover:bg-[#D9BE98]"
            >
              <MessageCircle className="h-4 w-4" />
              Enquire About This Concept
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
