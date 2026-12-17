import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/siteData';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-ivory/95 backdrop-blur-md border-b border-sand-dark/80 shadow-subtle'
          : 'bg-navy/55 backdrop-blur-sm border-b border-ivory/10'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne rounded"
          aria-label="HMS Interiors Home"
        >
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-sm border font-serif text-lg font-semibold tracking-wider transition-colors ${
              scrolled || mobileOpen
                ? 'border-champagne/60 bg-navy text-champagne'
                : 'border-champagne/70 bg-navy/80 text-champagne'
            }`}
          >
            HMS
          </span>
          <div className="flex flex-col leading-none">
            <span
              className={`font-serif text-xl font-semibold tracking-wide transition-colors ${
                scrolled || mobileOpen ? 'text-navy' : 'text-ivory'
              }`}
            >
              HMS Interiors
            </span>
            <span
              className={`mt-1 text-[10px] font-medium uppercase tracking-[0.22em] transition-colors ${
                scrolled || mobileOpen ? 'text-sage-dark' : 'text-champagne-light'
              }`}
            >
              Madurai
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium tracking-wide transition-colors hover:text-champagne focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne rounded px-1 py-0.5 ${
                scrolled ? 'text-charcoal' : 'text-ivory/90'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Call CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={BUSINESS_INFO.phoneHref}
            className={`inline-flex items-center gap-2 rounded-sm border px-3.5 py-2 text-xs font-semibold tracking-wider transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne sm:px-4 sm:text-sm ${
              scrolled || mobileOpen
                ? 'border-navy bg-navy text-ivory hover:bg-navy-light'
                : 'border-champagne/80 bg-champagne/15 text-ivory hover:bg-champagne hover:text-navy'
            }`}
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-champagne" aria-hidden="true" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-sm border transition-colors lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${
              scrolled || mobileOpen
                ? 'border-sand-dark text-navy hover:bg-sand'
                : 'border-ivory/25 text-ivory hover:bg-ivory/10'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="border-t border-sand-dark bg-ivory px-4 pb-6 pt-4 lg:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-sm px-3 py-2.5 text-base font-medium text-charcoal transition-colors hover:bg-sand hover:text-navy"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
