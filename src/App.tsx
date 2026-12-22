import { useCallback, useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { ConsultationForm } from './components/ConsultationForm';
import { DesignProcess } from './components/DesignProcess';
import { FinalCtaFooter } from './components/FinalCtaFooter';
import { FloatingActions } from './components/FloatingActions';
import { HeroScene } from './components/HeroScene';
import { LoadingIntro } from './components/LoadingIntro';
import { LocationSection } from './components/LocationSection';
import { MaterialsShowcase } from './components/MaterialsShowcase';
import { Navbar, type PageRoute } from './components/Navbar';
import { PortfolioGallery } from './components/PortfolioGallery';
import { ReviewsSection } from './components/ReviewsSection';
import { RoomExplorer3D } from './components/RoomExplorer3D';
import { ScrollTransformation } from './components/ScrollTransformation';
import { ServicesSection } from './components/ServicesSection';
import { IMAGES } from './config/business';

const VALID_PAGES: ReadonlyArray<PageRoute> = [
  'home',
  'about',
  'services',
  'experience',
  'portfolio',
  'reviews',
  'contact',
];

const PAGE_SEO: Record<PageRoute, { title: string; description: string }> = {
  home: {
    title: 'Viveks Interior Designer | Malkajgiri, Hyderabad',
    description:
      'Transform your space with Viveks Interior Designer in Malkajgiri, Hyderabad. Explore 3D interior concepts, material ideas, and book a consultation.',
  },
  about: {
    title: 'About | Viveks Interior Designer – Hyderabad',
    description:
      'Learn about Viveks Interior Designer in Safilguda, Malkajgiri, Hyderabad and our five-step interior design consultation and space planning process.',
  },
  services: {
    title: 'Interior Services | Viveks Interior Designer',
    description:
      'Explore living rooms, modular kitchens, bedrooms, false ceilings, TV units, wardrobes, offices, and curated material finishes in Malkajgiri, Hyderabad.',
  },
  experience: {
    title: '3D Experience | Viveks Interior Designer',
    description:
      'Interact with our 6-stage home transformation, 3D room explorer with live material palettes, and before-and-after interior comparison.',
  },
  portfolio: {
    title: 'Design Inspirations | Viveks Interior Designer',
    description:
      'Browse conceptual interior design inspirations across living rooms, modular kitchens, bedrooms, and commercial spaces by Viveks Interior Designer.',
  },
  reviews: {
    title: 'Reviews | Viveks Interior Designer – Malkajgiri',
    description:
      'View verified Google Business Profile review links and share feedback for Viveks Interior Designer in Safilguda, Malkajgiri, Hyderabad.',
  },
  contact: {
    title: 'Contact & Consultation | Viveks Interior Designer',
    description:
      'Contact Viveks Interior Designer in Safilguda, Malkajgiri, Hyderabad on +91 90004 27133 or WhatsApp to discuss your interior design project.',
  },
};

function parseRouteFromHash(): PageRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  if ((VALID_PAGES as readonly string[]).includes(raw)) {
    return raw as PageRoute;
  }
  return 'home';
}

function HomeOverviewGrid({ onNavigate }: { onNavigate: (page: PageRoute) => void }) {
  const cards: Array<{
    page: PageRoute;
    kicker: string;
    title: string;
    description: string;
    image: string;
  }> = [
    {
      page: 'experience',
      kicker: 'Interactive 3D',
      title: '3D Experience & Transformation',
      description:
        'Explore the 6-stage scroll home transformation, interactive room explorer with live material switching, and before-and-after comparison.',
      image: IMAGES.afterRoom,
    },
    {
      page: 'services',
      kicker: '8 Proposed Categories',
      title: 'Interior Design Services',
      description:
        'Browse living rooms, modular kitchens, bedrooms, false ceilings, TV units, wardrobes, offices, and finish samples.',
      image: IMAGES.modularKitchen,
    },
    {
      page: 'portfolio',
      kicker: 'Conceptual Gallery',
      title: 'Design Inspirations',
      description:
        'Filter curated conceptual interior studies and inspect full-screen previews across lighting and material palettes.',
      image: IMAGES.masterBedroom,
    },
  ];

  return (
    <section className="bg-[#141414] py-20 text-[#F5F1E8] sm:py-24">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#F5F1E8]/12 pb-6">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-[#C6A477]">
              Explore Viveks Interior Designer
            </p>
            <h2
              className="mt-2 font-serif font-medium text-[#F5F1E8]"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.1rem)' }}
            >
              Navigate Every Experience
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#C6A477] hover:text-[#F5F1E8]"
          >
            About Our Studio
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <button
              key={card.page}
              type="button"
              onClick={() => onNavigate(card.page)}
              className="group flex cursor-pointer flex-col border border-[#F5F1E8]/12 bg-[#1B1917] text-left transition-colors hover:border-[#C6A477]/60"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#221F1C]">
                <img
                  src={card.image}
                  alt={card.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-[11px] tracking-[0.2em] text-[#C6A477]">
                  {card.kicker}
                </span>
                <h3 className="mt-2 font-serif text-2xl text-[#F5F1E8]">
                  {card.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#D8CBB8]/85">
                  {card.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#C6A477] group-hover:text-[#F5F1E8]">
                  Open Page
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [activePage, setActivePage] = useState<PageRoute>(() => parseRouteFromHash());
  const [preselectedService, setPreselectedService] = useState<string | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const handleIntroComplete = useCallback(() => setIntroDone(true), []);
  const handleClearPreselect = useCallback(() => setPreselectedService(null), []);

  useEffect(() => {
    const onQuota = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(parseRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const seo = PAGE_SEO[activePage];
    document.title = seo.title;

    const setMeta = (selector: string, attr: 'name' | 'property', key: string, value: string) => {
      let tag = document.head.querySelector(selector) as HTMLMetaElement | null;
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', value);
    };

    const baseUrl = `${window.location.origin}${window.location.pathname}`;
    const canonicalUrl = activePage === 'home' ? baseUrl : `${baseUrl}#/${activePage}`;
    const ogImageUrl = `${window.location.origin}${IMAGES.heroLiving}`;

    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    setMeta('meta[name="description"]', 'name', 'description', seo.description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', seo.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', seo.description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMeta('meta[property="og:image"]', 'property', 'og:image', ogImageUrl);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl);
  }, [activePage]);

  const navigateTo = useCallback((page: PageRoute) => {
    const targetHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const goToContact = useCallback(() => navigateTo('contact'), [navigateTo]);
  const goToExperience = useCallback(() => navigateTo('experience'), [navigateTo]);

  const handleSelectService = useCallback(
    (serviceTitle: string) => {
      setPreselectedService(serviceTitle);
      navigateTo('contact');
    },
    [navigateTo]
  );

  // Add top header spacer for non-hero dedicated pages
  const subpageTopPad = activePage === 'home' ? '' : 'pt-16 lg:pt-20';

  return (
    <div className="min-h-screen bg-[#141414] text-[#F5F1E8]">
      {mapsQuotaExceeded && (
        <div className="sticky top-0 z-[110] border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {!introDone && <LoadingIntro onComplete={handleIntroComplete} />}

      <Navbar
        activePage={activePage}
        onNavigate={navigateTo}
        onDiscussClick={goToContact}
      />

      <main className={subpageTopPad}>
        {activePage === 'home' && (
          <>
            <HeroScene
              onDiscussClick={goToContact}
              onExploreClick={goToExperience}
            />
            <HomeOverviewGrid onNavigate={navigateTo} />
          </>
        )}

        {activePage === 'about' && (
          <>
            <AboutSection />
            <DesignProcess />
          </>
        )}

        {activePage === 'services' && (
          <>
            <ServicesSection onSelectService={handleSelectService} />
            <MaterialsShowcase />
          </>
        )}

        {activePage === 'experience' && (
          <>
            <ScrollTransformation onTransformCta={goToContact} />
            <RoomExplorer3D />
            <BeforeAfterSlider />
          </>
        )}

        {activePage === 'portfolio' && (
          <>
            <PortfolioGallery />
            <BeforeAfterSlider />
          </>
        )}

        {activePage === 'reviews' && <ReviewsSection />}

        {activePage === 'contact' && (
          <>
            <ConsultationForm
              preselectedService={preselectedService}
              onClearPreselect={handleClearPreselect}
            />
            <LocationSection />
          </>
        )}
      </main>

      <FinalCtaFooter onDiscussClick={goToContact} onNavigate={navigateTo} />

      <FloatingActions />
    </div>
  );
}
