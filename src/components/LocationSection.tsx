import { useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
} from '@vis.gl/react-google-maps';
import {
  Check,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  BUSINESS_CONFIG,
  DEFAULT_WHATSAPP_MESSAGE,
  PHONE_LINK,
} from '../config/business';

export function LocationSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const [infoOpen, setInfoOpen] = useState(true);
  const [copied, setCopied] = useState(false);

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_CONFIG.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard blocked
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative bg-[#F5F1E8] py-20 text-[#141414] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Address & Actions Column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.22em] text-[#624936]">
                Visit &amp; Connect
              </p>
              <h2
                className="mt-2 font-serif font-medium leading-[1.08] text-[#141414]"
                style={{ fontSize: 'clamp(2.15rem, 4vw, 3.35rem)' }}
              >
                Let&apos;s Meet and Design Something Beautiful
              </h2>

              <div className="mt-8 space-y-4 border-t border-[#624936]/20 pt-7">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#9D7D52]" />
                  <address className="not-italic text-sm leading-relaxed text-[#3a322c]">
                    <strong className="block font-semibold text-[#141414]">
                      {BUSINESS_CONFIG.name}
                    </strong>
                    {BUSINESS_CONFIG.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#9D7D52]" />
                  <a
                    href={PHONE_LINK}
                    className="text-sm font-semibold tabular-nums text-[#141414] hover:text-[#9D7D52]"
                  >
                    {BUSINESS_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
              <a
                href={BUSINESS_CONFIG.links.mapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#141414] px-4 py-3 text-xs font-semibold tracking-wider text-[#F5F1E8] transition-colors hover:bg-[#624936]"
              >
                <Navigation className="h-3.5 w-3.5" />
                Get Directions
              </a>
              <a
                href={BUSINESS_CONFIG.links.mapsSearch}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#624936]/40 px-4 py-3 text-xs font-semibold tracking-wider text-[#141414] transition-colors hover:border-[#C6A477] hover:bg-[#C6A477]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Open in Google Maps
              </a>
              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex cursor-pointer items-center justify-center gap-2 border border-[#624936]/30 px-4 py-3 text-xs font-medium text-[#3a322c] transition-colors hover:border-[#141414] hover:text-[#141414]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-700" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Address
                  </>
                )}
              </button>
              <a
                href={PHONE_LINK}
                className="inline-flex items-center justify-center gap-2 border border-[#624936]/30 px-4 py-3 text-xs font-medium text-[#3a322c] hover:border-[#141414] hover:text-[#141414]"
              >
                <Phone className="h-3.5 w-3.5" />
                Call Now
              </a>
              <a
                href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 inline-flex items-center justify-center gap-2 bg-[#25D366] px-4 py-3 text-xs font-semibold tracking-wider text-[#141414] transition-opacity hover:opacity-90 sm:col-auto"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Interactive Lazy-Loaded Google Map */}
          <div className="h-[420px] w-full overflow-hidden border border-[#624936]/25 bg-[#E6DED0] lg:col-span-7 lg:h-full lg:min-h-[460px]">
            {shouldLoadMap && apiKey ? (
              <APIProvider apiKey={apiKey} language="en" region="IN">
                <GoogleMap
                  style={{ width: '100%', height: '100%' }}
                  defaultCenter={BUSINESS_CONFIG.coordinates}
                  defaultZoom={16}
                  mapId="DEMO_MAP_ID"
                  gestureHandling="cooperative"
                  internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                >
                  <AdvancedMarker
                    position={BUSINESS_CONFIG.coordinates}
                    title={BUSINESS_CONFIG.name}
                    onClick={() => setInfoOpen((v) => !v)}
                  >
                    <Pin
                      background="#141414"
                      borderColor="#C6A477"
                      glyphColor="#C6A477"
                    />
                  </AdvancedMarker>
                  {infoOpen && (
                    <InfoWindow
                      position={BUSINESS_CONFIG.coordinates}
                      onCloseClick={() => setInfoOpen(false)}
                    >
                      <div className="max-w-[220px] p-1 font-sans text-[#141414]">
                        <p className="text-xs font-bold">{BUSINESS_CONFIG.name}</p>
                        <p className="mt-1 text-[11px] leading-snug text-[#4a433d]">
                          Safilguda, Malkajgiri, Hyderabad 500056
                        </p>
                        <a
                          href={BUSINESS_CONFIG.links.mapsDirections}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1.5 inline-block text-[11px] font-semibold text-[#624936] underline"
                        >
                          Get Directions
                        </a>
                      </div>
                    </InfoWindow>
                  )}
                </GoogleMap>
              </APIProvider>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                <MapPin className="h-8 w-8 text-[#9D7D52]" />
                <p className="mt-3 font-serif text-2xl text-[#141414]">
                  {BUSINESS_CONFIG.name}
                </p>
                <p className="mt-1 max-w-sm text-xs leading-relaxed text-[#624936]">
                  Safilguda, Malkajgiri, Hyderabad, Telangana 500056
                </p>
                <a
                  href={BUSINESS_CONFIG.links.mapsSearch}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 bg-[#141414] px-5 py-2.5 text-xs font-semibold text-[#F5F1E8]"
                >
                  Open Interactive Google Map
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
