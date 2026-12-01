import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Language } from '../config/brand';
import type { TranslationSchema } from '../i18n/translations';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: TranslationSchema['nav'];
}

export function Navbar({ language, onLanguageChange, t }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navItems = [
    { href: '#home', label: t.home },
    { href: '#about', label: t.about },
    { href: '#projects', label: t.projects },
    { href: '#expertise', label: t.expertise },
    { href: '#contact', label: t.contact },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#080808]/92 backdrop-blur-md border-b border-white/10'
          : 'bg-[#080808]/70 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-8 px-6 lg:h-20 lg:px-10">
        {/* Zone 1: Brand */}
        <a
          href="#home"
          className="focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
          onClick={() => setMobileOpen(false)}
        >
          <BrandLogo showFullName />
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-[#D0D0D0] transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label={t.languageLabel}
            className="inline-flex items-center border border-white/20 bg-[#080808]"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={language === 'en'}
              className={`min-h-[36px] px-3 text-xs font-semibold tracking-wider whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white ${
                language === 'en'
                  ? 'bg-white text-[#080808]'
                  : 'text-[#888888] hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('fr')}
              aria-pressed={language === 'fr'}
              className={`min-h-[36px] px-3 text-xs font-semibold tracking-wider whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white ${
                language === 'fr'
                  ? 'bg-white text-[#080808]'
                  : 'text-[#888888] hover:text-white'
              }`}
            >
              FR
            </button>
          </div>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? t.closeMenu : t.openMenu}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-white transition-colors hover:border-white md:hidden focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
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
          className="border-t border-white/10 bg-[#080808] px-6 py-6 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-white/10">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center font-display text-lg font-medium text-[#D0D0D0] transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
