import { ExternalLink, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="border-y border-sand-dark/70 bg-sand/60 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="reveal rounded-sm border border-champagne/40 bg-ivory px-6 py-12 shadow-subtle sm:px-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sage-dark">
            Client Trust &amp; Reputation
          </p>

          <h2 className="mt-3 font-serif text-3xl font-semibold text-navy sm:text-4xl">
            Rated {BUSINESS_INFO.googleRating} Out of 5 on Google
          </h2>

          <div
            className="mt-6 flex items-center justify-center gap-1.5"
            aria-label="5.0 out of 5 stars on Google"
          >
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star
                key={idx}
                className="h-6 w-6 fill-champagne text-champagne"
                aria-hidden="true"
              />
            ))}
          </div>

          <p className="mt-4 font-serif text-2xl font-medium text-navy">
            {BUSINESS_INFO.googleRating} / 5.0 &mdash; {BUSINESS_INFO.googleReviewCount}{' '}
            Google Reviews
          </p>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-charcoal/75">
            HMS Interiors holds a verified {BUSINESS_INFO.googleRating}-star rating
            across {BUSINESS_INFO.googleReviewCount} Google reviews from clients in
            Madurai. You can view our business profile directly on Google Maps.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={BUSINESS_INFO.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-navy bg-navy px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition-colors hover:bg-navy-light focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            >
              <span>View Google Reviews</span>
              <ExternalLink className="h-3.5 w-3.5 text-champagne" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
