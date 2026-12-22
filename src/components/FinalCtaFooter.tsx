import { useState } from 'react';
import { ExternalLink, MessageCircle, Navigation, Phone, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  BUSINESS_CONFIG,
  DEFAULT_WHATSAPP_MESSAGE,
  IMAGES,
  PHONE_LINK,
  PROPOSED_SERVICES,
} from '../config/business';
import { MonogramLogo } from './MonogramLogo';

import type { PageRoute } from './Navbar';

interface FinalCtaFooterProps {
  onDiscussClick: () => void;
  onNavigate: (page: PageRoute) => void;
}

export function FinalCtaFooter({ onDiscussClick, onNavigate }: FinalCtaFooterProps) {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);
  const currentYear = new Date().getFullYear();

  const go = (page: PageRoute) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <>
      {/* Final Cinematic CTA */}
      <section className="relative flex min-h-[60vh] w-full items-center justify-center overflow-hidden bg-[#141414] py-20 text-center sm:min-h-[68vh] sm:py-24">
        <img
          src={IMAGES.heroLiving}
          alt="Warm illuminated conceptual luxury living room interior"
          referrerPolicy="no-referrer"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#141414]/65 via-[#141414]/55 to-[#141414]" />

        <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-xs font-medium tracking-[0.26em] text-[#C6A477]">
            {BUSINESS_CONFIG.primaryTagline}
          </p>
          <h2
            className="mt-4 font-serif font-medium leading-[1.06] text-[#F5F1E8]"
            style={{ fontSize: 'clamp(2.35rem, 5.5vw, 4.5rem)' }}
          >
            Your Dream Space Begins Here.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#D8CBB8]">
            Let&apos;s explore ideas, discover your style and create a space that feels uniquely yours.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={onDiscussClick}
              className="cursor-pointer bg-[#C6A477] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#141414] transition-colors hover:bg-[#D9BE98]"
            >
              Discuss Your Project
            </button>
            <a
              href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] px-6 py-3.5 text-xs font-semibold tracking-[0.12em] text-[#141414] transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>
            <a
              href={PHONE_LINK}
              className="inline-flex items-center gap-2 border border-[#F5F1E8]/35 bg-[#141414]/65 px-6 py-3.5 text-xs font-medium tracking-[0.12em] text-[#F5F1E8] transition-colors hover:border-[#C6A477] hover:text-[#C6A477]"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
            <a
              href={BUSINESS_CONFIG.links.mapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#F5F1E8]/35 bg-[#141414]/65 px-6 py-3.5 text-xs font-medium tracking-[0.12em] text-[#F5F1E8] transition-colors hover:border-[#C6A477] hover:text-[#C6A477]"
            >
              <Navigation className="h-4 w-4" />
              Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* Dark Luxury Footer */}
      <footer className="border-t border-[#C6A477]/20 bg-[#141414] pb-20 pt-16 text-[#D8CBB8] md:pb-12">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <MonogramLogo className="h-10 w-10" />
                <div>
                  <div className="font-serif text-2xl tracking-[0.2em] text-[#F5F1E8]">
                    VIVEKS
                  </div>
                  <div className="text-[11px] tracking-[0.26em] text-[#C6A477]">
                    INTERIOR DESIGNER
                  </div>
                </div>
              </div>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#D8CBB8]/80">
                Interior design studio located in Safilguda, Malkajgiri, Hyderabad, focused on balancing aesthetics, comfort, and practical living.
              </p>
              <p className="mt-4 font-serif text-lg italic text-[#D9BE98]">
                Thoughtfully Designed. Beautifully Crafted.
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-sans text-xs font-semibold tracking-[0.18em] text-[#C6A477]">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {(
                  [
                    { label: 'Home', id: 'home' },
                    { label: 'About', id: 'about' },
                    { label: 'Services', id: 'services' },
                    { label: '3D Experience', id: 'experience' },
                    { label: 'Design Inspirations', id: 'portfolio' },
                    { label: 'Reviews', id: 'reviews' },
                    { label: 'Contact', id: 'contact' },
                  ] as Array<{ label: string; id: PageRoute }>
                ).map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.id === 'home' ? '#/' : `#/${item.id}`}
                      onClick={go(item.id)}
                      className="text-[#D8CBB8]/80 transition-colors hover:text-[#C6A477]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Proposed Services */}
            <div className="lg:col-span-3">
              <h3 className="font-sans text-xs font-semibold tracking-[0.18em] text-[#C6A477]">
                Proposed Services
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                {PROPOSED_SERVICES.slice(0, 6).map((svc) => (
                  <li key={svc.id}>
                    <a
                      href="#/services"
                      onClick={go('services')}
                      className="text-[#D8CBB8]/80 transition-colors hover:text-[#C6A477]"
                    >
                      {svc.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Verified Contact */}
            <div className="lg:col-span-3">
              <h3 className="font-sans text-xs font-semibold tracking-[0.18em] text-[#C6A477]">
                Location &amp; Contact
              </h3>
              <address className="mt-4 not-italic text-sm leading-relaxed text-[#D8CBB8]/80">
                {BUSINESS_CONFIG.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>

              <div className="mt-4 space-y-2 text-sm">
                <a
                  href={PHONE_LINK}
                  className="block font-semibold tabular-nums text-[#F5F1E8] hover:text-[#C6A477]"
                >
                  {BUSINESS_CONFIG.phoneDisplay}
                </a>
                <a
                  href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#25D366] hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Chat on WhatsApp
                </a>
              </div>

              <div className="mt-4 flex flex-col gap-1.5 text-xs">
                <a
                  href={BUSINESS_CONFIG.links.mapsDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#D8CBB8]/80 hover:text-[#C6A477]"
                >
                  Google Maps Directions
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={BUSINESS_CONFIG.links.googleReviews}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#D8CBB8]/80 hover:text-[#C6A477]"
                >
                  Google Reviews ({BUSINESS_CONFIG.reportedRating.value.toFixed(1)}/5 reported)
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar with Created By A&I Nexus Credit */}
          <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#F5F1E8]/10 pt-6 text-xs text-[#D8CBB8]/65 sm:flex-row">
            <p>© {currentYear} {BUSINESS_CONFIG.name}. All rights reserved.</p>
            <p className="font-medium tracking-[0.12em] text-[#C6A477]">
              Created By A&amp;I Nexus
            </p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="cursor-pointer hover:text-[#C6A477]"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="cursor-pointer hover:text-[#C6A477]"
              >
                Terms of Use
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Legal Policy Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4"
        >
          <div className="max-h-[80vh] w-full max-w-xl overflow-y-auto border border-[#C6A477]/35 bg-[#1B1917] p-6 sm:p-8 text-[#D8CBB8]">
            <div className="flex items-center justify-between border-b border-[#F5F1E8]/12 pb-4">
              <h3 className="font-serif text-2xl text-[#F5F1E8]">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Use'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#F5F1E8]/20 text-[#F5F1E8] hover:border-[#C6A477]"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {legalModal === 'privacy' ? (
              <div className="mt-4 space-y-3 text-sm leading-relaxed">
                <p>
                  This website for {BUSINESS_CONFIG.name} does not store consultation form entries on a backend server. Project enquiry details are formatted strictly on your device to open a prefilled WhatsApp message when you choose to contact us.
                </p>
                <p>
                  Interactive map functionality uses Google Maps Platform services and is subject to the Google Privacy Policy and Google Maps End User Additional Terms of Service.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-sm leading-relaxed">
                <p>
                  3D interiors, before-and-after comparisons, material samples, and design inspirations shown on this website are illustrative conceptual visualisations unless explicitly labeled as verified completed customer projects.
                </p>
                <p>
                  Proposed service categories, workflows, pricing enquiries, and brand identity assets are subject to direct confirmation with {BUSINESS_CONFIG.name}. Google Maps features integrated on this site are governed by Google Maps Platform Terms of Service.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
