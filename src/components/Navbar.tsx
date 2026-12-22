import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS_CONFIG, PHONE_LINK } from '../config/business';
import { MonogramLogo } from './MonogramLogo';

export type PageRoute =
  | 'home'
  | 'about'
  | 'services'
  | 'experience'
  | 'portfolio'
  | 'reviews'
  | 'contact';

export const NAV_ITEMS: ReadonlyArray<{ id: PageRoute; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: '3D Experience' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onDiscussClick: () => void;
}

export function Navbar({ activePage, onNavigate, onDiscussClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (id: PageRoute) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  const solidHeader = scrolled || activePage !== 'home';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          solidHeader
            ? 'border-b border-[#C6A477]/20 bg-[#141414]/96'
            : 'bg-gradient-to-b from-[#141414]/82 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-6 px-4 sm:px-6 lg:h-20 lg:px-10">
          {/* Brand Wordmark */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A477]"
            aria-label="Viveks Interior Designer Home"
          >
            <MonogramLogo className="h-8 w-8 shrink-0" />
            <span className="font-serif text-lg tracking-[0.18em] text-[#F5F1E8] sm:text-xl">
              VIVEKS
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-5 lg:flex xl:gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={item.id === 'home' ? '#/' : `#/${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative shrink-0 whitespace-nowrap py-1 text-[13px] tracking-wide transition-colors ${
                    isActive
                      ? 'text-[#C6A477]'
                      : 'text-[#F5F1E8]/85 hover:text-[#F5F1E8]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 bottom-0 h-px origin-left bg-[#C6A477] transition-transform duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right CTA & Phone */}
          <div className="hidden shrink-0 items-center gap-4 lg:flex">
            <a
              href={PHONE_LINK}
              className="hidden items-center gap-1.5 whitespace-nowrap text-xs tabular-nums tracking-wide text-[#D8CBB8] transition-colors hover:text-[#C6A477] xl:flex"
            >
              <Phone className="h-3.5 w-3.5 text-[#C6A477]" />
              {BUSINESS_CONFIG.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={onDiscussClick}
              className="shrink-0 cursor-pointer whitespace-nowrap border border-[#C6A477] bg-[#C6A477] px-4 py-2 text-xs font-semibold tracking-wider text-[#141414] transition-colors hover:bg-[#D9BE98]"
            >
              Discuss Your Project
            </button>
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center border border-[#F5F1E8]/20 text-[#F5F1E8] transition-colors hover:border-[#C6A477] hover:text-[#C6A477] lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Full-Screen Animated Mobile Menu */}
      <div
        className={`fixed inset-0 z-[60] flex flex-col bg-[#141414] transition-all duration-300 lg:hidden ${
          mobileOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-4 opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div className="flex h-16 items-center justify-between border-b border-[#C6A477]/20 px-4">
          <div className="flex items-center gap-2.5">
            <MonogramLogo className="h-8 w-8" />
            <span className="font-serif text-lg tracking-[0.18em] text-[#F5F1E8]">
              VIVEKS
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="flex h-10 w-10 items-center justify-center border border-[#F5F1E8]/20 text-[#F5F1E8]"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex flex-1 flex-col justify-center gap-5 px-8">
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.id}
              href={item.id === 'home' ? '#/' : `#/${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              aria-current={activePage === item.id ? 'page' : undefined}
              className={`font-serif text-3xl tracking-wide transition-all duration-300 ${
                activePage === item.id ? 'text-[#C6A477]' : 'text-[#F5F1E8]'
              }`}
              style={{ transitionDelay: `${mobileOpen ? idx * 35 : 0}ms` }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="space-y-3 border-t border-[#F5F1E8]/10 px-8 py-6">
          <a
            href={PHONE_LINK}
            className="flex items-center gap-2 text-sm tabular-nums text-[#D8CBB8]"
          >
            <Phone className="h-4 w-4 text-[#C6A477]" />
            {BUSINESS_CONFIG.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onDiscussClick();
            }}
            className="w-full bg-[#C6A477] px-5 py-3 text-xs font-semibold tracking-wider text-[#141414]"
          >
            Discuss Your Project
          </button>
        </div>
      </div>
    </>
  );
}
