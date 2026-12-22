import { useEffect, useState } from 'react';
import { ArrowUp, Navigation, Phone } from 'lucide-react';
import {
  buildWhatsAppUrl,
  BUSINESS_CONFIG,
  DEFAULT_WHATSAPP_MESSAGE,
  PHONE_LINK,
} from '../config/business';

function WhatsAppIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.51 2 2 6.46 2 11.96c0 1.94.56 3.74 1.52 5.27L2 22l4.94-1.48a10.02 10.02 0 0 0 5.1 1.39h.01c5.52 0 10.03-4.46 10.03-9.96A9.93 9.93 0 0 0 12.04 2Zm5.84 14.08c-.25.69-1.44 1.32-1.99 1.4-.51.07-1.15.1-1.86-.12-.43-.14-.98-.32-1.69-.62-2.97-1.27-4.91-4.26-5.06-4.46-.15-.2-1.2-1.59-1.2-3.03 0-1.44.75-2.15 1.02-2.44.27-.29.59-.37.78-.37h.56c.18 0 .42-.07.66.5.25.58.84 2.02.91 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.77 1.26 1.65 2.04 1.13 1 2.09 1.31 2.38 1.46.3.14.47.12.64-.07.17-.2.74-.86.94-1.15.2-.29.39-.24.66-.14.27.1 1.72.81 2.01.95.3.15.49.22.56.34.08.13.08.72-.17 1.41Z" />
    </svg>
  );
}

export function FloatingActions() {
  const [scrollPct, setScrollPct] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      setScrollPct(Math.min(1, Math.max(0, scrollY / maxScroll)));
      setShowTop(scrollY > window.innerHeight * 0.65);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const ringRadius = 21;
  const circumference = 2 * Math.PI * ringRadius;
  const dashOffset = circumference * (1 - scrollPct);

  const waUrl = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);

  return (
    <>
      {/* Desktop & Tablet Floating Action Stack (bottom-right) */}
      <div className="fixed bottom-20 right-4 z-40 flex flex-col items-end gap-3 md:bottom-6 md:right-6">
        {/* Smart Back-to-Top with Champagne Gold Scroll Ring */}
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-[#141414]/95 text-[#C6A477] shadow-lg transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A477]"
            aria-label="Scroll back to top"
          >
            <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
              <circle
                cx="24"
                cy="24"
                r={ringRadius}
                fill="none"
                stroke="rgba(198,164,119,0.22)"
                strokeWidth="1.5"
              />
              <circle
                cx="24"
                cy="24"
                r={ringRadius}
                fill="none"
                stroke="#C6A477"
                strokeWidth="1.5"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
              />
            </svg>
            <ArrowUp className="h-4 w-4" />
          </button>
        )}

        {/* Desktop Floating Call Now Button */}
        <a
          href={PHONE_LINK}
          className="hidden h-12 w-12 items-center justify-center rounded-full border border-[#C6A477]/65 bg-[#141414] text-[#C6A477] shadow-lg transition-colors hover:bg-[#C6A477] hover:text-[#141414] md:flex"
          aria-label={`Call ${BUSINESS_CONFIG.name} at ${BUSINESS_CONFIG.phoneDisplay}`}
          title={`Call ${BUSINESS_CONFIG.phoneDisplay}`}
        >
          <Phone className="h-5 w-5" />
        </a>

        {/* Official WhatsApp Button (Desktop) */}
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:scale-105 md:flex"
          aria-label="Chat With Our Design Team on WhatsApp"
        >
          <span className="whatsapp-ring pointer-events-none absolute inset-0 rounded-full border-2 border-[#25D366]" />
          <WhatsAppIcon className="h-7 w-7" />
          <span className="pointer-events-none absolute right-16 whitespace-nowrap border border-[#C6A477]/30 bg-[#141414] px-3 py-1.5 text-xs text-[#F5F1E8] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            Chat With Our Design Team
          </span>
        </a>
      </div>

      {/* Mobile Fixed Bottom Action Bar (Call Now | WhatsApp | Directions) */}
      <nav
        aria-label="Quick contact actions"
        className="fixed inset-x-0 bottom-0 z-40 grid h-14 grid-cols-3 border-t border-[#C6A477]/30 bg-[#141414]/98 md:hidden"
      >
        <a
          href={PHONE_LINK}
          className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#F5F1E8]"
        >
          <Phone className="h-4 w-4 text-[#C6A477]" />
          Call Now
        </a>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 bg-[#25D366] text-xs font-semibold text-[#141414]"
        >
          <WhatsAppIcon className="h-4 w-4" />
          WhatsApp
        </a>
        <a
          href={BUSINESS_CONFIG.links.mapsDirections}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#F5F1E8]"
        >
          <Navigation className="h-4 w-4 text-[#C6A477]" />
          Directions
        </a>
      </nav>
    </>
  );
}
