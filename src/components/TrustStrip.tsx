import { MapPin, Phone, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

export function TrustStrip() {
  return (
    <section
      aria-label="Verified Business Highlights"
      className="border-y border-champagne/25 bg-navy text-ivory"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-ivory/10 px-4 sm:px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-8">
        {/* Verified Google Rating */}
        <div className="flex items-center justify-center gap-4 py-5 md:justify-start md:pr-6">
          <div className="flex items-center gap-1 text-champagne" aria-label="5.0 out of 5 stars">
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star key={idx} className="h-4 w-4 fill-champagne text-champagne" aria-hidden="true" />
            ))}
          </div>
          <div>
            <p className="text-sm font-semibold tracking-wide text-ivory">
              {BUSINESS_INFO.googleRating}/5 Google Rating
            </p>
            <p className="text-xs text-sand/75">
              Based on {BUSINESS_INFO.googleReviewCount} verified Google reviews
            </p>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center justify-center gap-3.5 py-5 md:px-6">
          <MapPin className="h-5 w-5 shrink-0 text-sage-light" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold tracking-wide text-ivory">
              Thathaneri, Madurai
            </p>
            <p className="text-xs text-sand/75">
              Rajendran Uma Complex, Tamil Nadu 625018
            </p>
          </div>
        </div>

        {/* Direct Phone */}
        <div className="flex items-center justify-center gap-3.5 py-5 md:justify-end md:pl-6">
          <Phone className="h-5 w-5 shrink-0 text-terracotta-light" aria-hidden="true" />
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-sand/70">
              Speak With Us
            </p>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="text-sm font-semibold tracking-wide text-ivory transition-colors hover:text-champagne"
            >
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
