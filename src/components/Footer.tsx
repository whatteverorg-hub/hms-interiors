import { MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/siteData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-champagne/25 bg-navy text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-champagne/60 bg-navy-light font-serif text-lg font-semibold text-champagne">
                HMS
              </span>
              <div>
                <p className="font-serif text-2xl font-semibold tracking-wide text-ivory">
                  HMS Interiors
                </p>
                <p className="text-[11px] uppercase tracking-[0.2em] text-champagne-light">
                  {BUSINESS_INFO.category} &bull; Madurai
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-sand/75">
              Thoughtful interior design and quality interior works for residential and
              commercial spaces in Madurai, Tamil Nadu.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-sand/80 transition-colors hover:text-champagne"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne">
              Contact
            </h3>
            <div className="mt-4 space-y-3 text-sm text-sand/80">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center gap-2.5 font-medium text-ivory transition-colors hover:text-champagne"
              >
                <Phone className="h-4 w-4 shrink-0 text-champagne" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage-light" aria-hidden="true" />
                <span>{BUSINESS_INFO.address}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ivory/10 pt-7 text-xs text-sand/60 sm:flex-row">
          <p>&copy; {year} {BUSINESS_INFO.name}. All rights reserved.</p>
          <p>Aruldospuram, Thathaneri, Madurai, Tamil Nadu</p>
        </div>
      </div>
    </footer>
  );
}
