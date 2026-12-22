import { ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  PROPOSED_SERVICES,
  type ServiceItem,
} from '../config/business';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

function ArchitecturalPlate({ motif }: { motif: ServiceItem['architecturalMotif'] }) {
  return (
    <div className="blueprint-grid relative flex h-full w-full flex-col justify-between bg-[#1D1B18] p-6">
      <div className="flex items-center justify-between text-[11px] tracking-[0.2em] text-[#C6A477]/75">
        <span>CONCEPT ELEVATION</span>
        <span>SCALE NTS</span>
      </div>
      <svg
        viewBox="0 0 280 120"
        fill="none"
        className="mx-auto my-2 h-28 w-full max-w-[260px]"
        aria-hidden="true"
      >
        {motif === 'tv' && (
          <>
            <rect x="20" y="16" width="240" height="88" stroke="#C6A477" strokeOpacity="0.4" />
            {[40, 58, 76, 94, 186, 204, 222, 240].map((x) => (
              <line key={x} x1={x} y1="16" x2={x} y2="104" stroke="#C6A477" strokeOpacity="0.3" />
            ))}
            <rect x="86" y="28" width="108" height="52" stroke="#F5F1E8" strokeWidth="1.2" />
            <rect x="46" y="88" width="188" height="16" stroke="#C6A477" strokeWidth="1.2" />
          </>
        )}
        {motif === 'wardrobe' && (
          <>
            <rect x="35" y="12" width="210" height="96" stroke="#C6A477" strokeOpacity="0.6" />
            <line x1="87.5" y1="12" x2="87.5" y2="108" stroke="#C6A477" strokeOpacity="0.45" />
            <line x1="140" y1="12" x2="140" y2="108" stroke="#F5F1E8" strokeOpacity="0.55" />
            <line x1="192.5" y1="12" x2="192.5" y2="108" stroke="#C6A477" strokeOpacity="0.45" />
            <line x1="80" y1="48" x2="80" y2="72" stroke="#C6A477" strokeWidth="1.6" />
            <line x1="147" y1="48" x2="147" y2="72" stroke="#C6A477" strokeWidth="1.6" />
            <line x1="200" y1="48" x2="200" y2="72" stroke="#C6A477" strokeWidth="1.6" />
          </>
        )}
        {motif === 'home' && (
          <>
            <rect x="24" y="14" width="232" height="92" stroke="#C6A477" strokeOpacity="0.6" />
            <line x1="115" y1="14" x2="115" y2="78" stroke="#F5F1E8" strokeOpacity="0.5" />
            <line x1="185" y1="48" x2="185" y2="106" stroke="#F5F1E8" strokeOpacity="0.5" />
            <line x1="24" y1="62" x2="90" y2="62" stroke="#C6A477" strokeOpacity="0.4" />
            <rect x="42" y="28" width="52" height="20" stroke="#C6A477" strokeOpacity="0.45" />
            <rect x="132" y="28" width="38" height="34" stroke="#C6A477" strokeOpacity="0.45" />
            <circle cx="220" cy="78" r="14" stroke="#C6A477" strokeOpacity="0.45" />
          </>
        )}
      </svg>
      <div className="text-[11px] tracking-wide text-[#D8CBB8]/65">
        Proposed Design Category
      </div>
    </div>
  );
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative bg-[#141414] py-20 text-[#F5F1E8] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#F5F1E8]/12 pb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] text-[#C6A477]">
              Proposed Service Categories
            </p>
            <h2
              className="mt-2 font-serif font-medium leading-[1.08] text-[#F5F1E8]"
              style={{ fontSize: 'clamp(2.15rem, 4.2vw, 3.5rem)' }}
            >
              Design Solutions for Every Space
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#D8CBB8] sm:text-base">
              Explore possible residential and commercial interior categories. Final service scope and availability are confirmed directly during consultation.
            </p>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-[#D8CBB8]/65">
            Imagery shown illustrates design possibilities rather than completed customer projects.
          </p>
        </div>

        {/* Service Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROPOSED_SERVICES.map((service) => (
            <article
              key={service.id}
              className="service-card-tilt group flex flex-col border border-[#F5F1E8]/10 bg-[#1B1917] hover:border-[#C6A477]/55"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#221F1C]">
                {service.image ? (
                  <img
                    src={service.image}
                    alt={`${service.title} conceptual visualisation`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <ArchitecturalPlate motif={service.architecturalMotif} />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B1917]/80 via-transparent to-transparent" />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="text-[11px] font-medium tabular-nums tracking-[0.2em] text-[#C6A477]">
                  {service.index}. Interior Category
                </div>
                <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-[#F5F1E8]">
                  {service.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#D8CBB8]/85">
                  {service.description}
                </p>

                <div className="mt-6 flex items-center justify-between gap-2 border-t border-[#F5F1E8]/10 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap text-xs font-semibold tracking-wide text-[#C6A477] transition-colors hover:text-[#F5F1E8]"
                  >
                    Discuss This Design
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <a
                    href={buildWhatsAppUrl(service.whatsappPrompt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap border border-[#25D366]/40 px-2.5 py-1.5 text-[11px] font-medium text-[#25D366] transition-colors hover:bg-[#25D366] hover:text-[#141414]"
                    aria-label={`Enquire about ${service.title} on WhatsApp`}
                  >
                    <MessageCircle className="h-3 w-3" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
