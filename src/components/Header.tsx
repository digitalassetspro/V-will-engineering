import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { VWillLogo } from './VWillLogo';
import { UI_COPY, type Lang } from '../data/siteData';

interface HeaderProps {
  currentPath: string;
  lang: Lang;
  onNavigate: (path: string, sectionId?: string) => void;
  onOpenEstimate: () => void;
}

export function Header({ currentPath, lang, onNavigate, onOpenEstimate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = UI_COPY[lang];

  const NAV_ITEMS = [
    { label: t.navHome, path: '/' },
    { label: t.navAbout, path: '/about-us/' },
    { label: t.navServices, path: '/', sectionId: 'services' },
    { label: t.navProjects, path: '/projects/' },
    { label: t.navLocations, path: '/locations/' },
    { label: t.navContact, path: '/', sectionId: 'enquiry-form' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (e: React.MouseEvent, path: string, sectionId?: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path, sectionId);
  };

  const isNavActive = (path: string, sectionId?: string) => {
    if (sectionId) return false;
    if (path === '/') return currentPath === '/';
    return currentPath.startsWith(path);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F7F5EF] border-b border-[#B9B9B1]/60 shadow-xs py-2.5'
          : 'bg-[#F7F5EF]/95 backdrop-blur-sm border-b border-[#B9B9B1]/35 py-3.5'
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Clean single-line brand lockup */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0B493B]"
          aria-label="V-Will Engineering Private Limited Home"
        >
          <VWillLogo variant="light-bg" size={scrolled ? 'sm' : 'md'} />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          className="hidden lg:flex items-center gap-6 text-[15px] font-medium text-[#202724]"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.path, item.sectionId);
            return (
              <a
                key={item.label}
                href={item.sectionId ? `/#${item.sectionId}` : item.path}
                onClick={(e) => handleLinkClick(e, item.path, item.sectionId)}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                  active
                    ? 'text-[#0B493B] border-[#C6A46A] font-semibold'
                    : 'text-[#202724]/85 border-transparent hover:text-[#0B493B] hover:border-[#0B493B]/40'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single high-contrast primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenEstimate();
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#F7F5EF] bg-[#0B493B] hover:bg-[#07352B] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
          >
            {t.navCta}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#202724] border border-[#B9B9B1] rounded-sm hover:bg-[#EFECE3] transition-colors cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-nav"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Lightweight Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-primary-nav"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#B9B9B1]/50 bg-[#F7F5EF] px-4 pt-3 pb-5"
        >
          <div className="flex flex-col divide-y divide-[#B9B9B1]/35">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.sectionId ? `/#${item.sectionId}` : item.path}
                onClick={(e) => handleLinkClick(e, item.path, item.sectionId)}
                className="py-3.5 text-base font-medium text-[#202724] hover:text-[#0B493B] flex items-center justify-between min-h-[44px]"
              >
                <span>{item.label}</span>
              </a>
            ))}
          </div>
          <div className="pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEstimate();
              }}
              className="w-full py-3.5 px-5 text-sm font-semibold text-[#F7F5EF] bg-[#0B493B] hover:bg-[#07352B] rounded-sm transition-colors min-h-[46px] cursor-pointer"
            >
              {t.navCta}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
