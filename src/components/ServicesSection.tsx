import {
  Archive,
  ArrowUpRight,
  BedDouble,
  Building2,
  Home,
  Lightbulb,
  Sofa,
  Tv,
  UtensilsCrossed,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/siteData';

const ICON_MAP: Record<ServiceItem['iconName'], typeof Home> = {
  home: Home,
  utensils: UtensilsCrossed,
  bed: BedDouble,
  tv: Tv,
  archive: Archive,
  lightbulb: Lightbulb,
  sofa: Sofa,
  building: Building2,
};

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="border-t border-sand-dark/70 bg-sand/55 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sage-dark">
              Our Services
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-navy sm:text-4xl lg:text-[2.75rem]">
              Complete Interior Works, Crafted With Precision
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-charcoal/75">
            From individual room upgrades to complete residential and commercial
            interiors across Madurai.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <article
                key={service.id}
                className="reveal group flex flex-col overflow-hidden rounded-sm border border-sand-dark bg-ivory shadow-subtle transition-all duration-300 hover:-translate-y-1 hover:border-champagne/70 hover:shadow-elevated"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-navy">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-navy/60 via-navy/10 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute bottom-3 left-3 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-champagne/50 bg-navy/85 text-champagne backdrop-blur-sm">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-serif text-xl font-semibold text-navy">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/75">
                    {service.description}
                  </p>
                  <div className="mt-5 border-t border-sand-dark/80 pt-3.5">
                    <a
                      href="#contact"
                      onClick={() => onSelectService(service.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy transition-colors hover:text-terracotta"
                    >
                      <span>Enquire Now</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
