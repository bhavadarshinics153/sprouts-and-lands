import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { OFFICIAL_ASSETS } from '../data/gameData';
import { ResilientImage } from './ResilientImage';

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'characters', label: 'Characters' },
  { id: 'features', label: 'Features' },
  { id: 'worlds', label: 'Worlds' },
  { id: 'gameplay', label: 'Gameplay' },
];

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#faf7eb]/95 backdrop-blur-sm border-b-2 border-[#c49a6c]/60 shadow-sm'
          : 'bg-[#faf7eb]/90 border-b border-[#dcb98a]/50'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Official Game Logo + Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#67835c] rounded-sm"
        >
          <ResilientImage
            src={OFFICIAL_ASSETS.logo}
            alt="Sprouts and Lands official logo"
            loading="eager"
            className="h-10 w-auto object-contain shrink-0"
            fallbackTitle="Sprouts & Lands"
          />
          <span className="font-pixel text-lg sm:text-xl font-bold tracking-tight text-[#353738] whitespace-nowrap shrink-0">
            Sprouts and Lands
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 font-pixel text-base font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#67835c] ${
                  isActive
                    ? 'text-[#566560] font-semibold'
                    : 'text-[#645552] hover:text-[#353738]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#67835c] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Pre-book CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#prebook"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('prebook');
            }}
            className="hidden sm:inline-flex items-center justify-center pixel-btn-primary rounded-md px-4 py-2 font-pixel text-sm font-semibold whitespace-nowrap shrink-0"
          >
            Pre-book
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center rounded-md border-2 border-[#8c7369] bg-[#f3e5c2] p-2 text-[#353738] hover:bg-[#f7ebaa] transition-colors min-h-[40px] min-w-[40px]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t-2 border-[#dcb98a] bg-[#faf7eb] px-4 py-4 shadow-md"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`flex items-center justify-between rounded-md px-3 py-2.5 font-pixel text-base transition-colors ${
                    isActive
                      ? 'bg-[#dff0bb] text-[#353738] font-semibold'
                      : 'text-[#474a4b] hover:bg-[#f3e5c2]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-serif-body text-[#566560]">
                      Current
                    </span>
                  )}
                </a>
              );
            })}
            <a
              href="#prebook"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('prebook');
              }}
              className="mt-2 flex items-center justify-center pixel-btn-primary rounded-md px-4 py-2.5 font-pixel text-base font-semibold"
            >
              Pre-book Free
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
