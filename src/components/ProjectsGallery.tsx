import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/siteData';

const CATEGORIES = [
  'All',
  'Bedroom & Wardrobe',
  'Modular Kitchen',
  'Ceiling & Lighting',
  'TV Unit & Storage',
  'TV Feature Wall',
] as const;

export function ProjectsGallery() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems: GalleryItem[] =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, filteredItems.length]);

  const activeItem =
    selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  return (
    <section id="projects" className="bg-ivory py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sage-dark">
              Interior Gallery
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-navy sm:text-4xl lg:text-[2.75rem]">
              Curated Interior Concepts &amp; Finishes
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
              Illustrative design concepts showcasing our material palette, custom
              joinery, modular kitchen layouts, false ceilings, and TV feature walls.
            </p>
          </div>

          {/* Category Filter */}
          <div
            role="tablist"
            aria-label="Filter gallery by interior category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(category);
                    setSelectedIndex(null);
                  }}
                  className={`rounded-sm border px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${
                    isActive
                      ? 'border-navy bg-navy text-ivory'
                      : 'border-sand-dark bg-sand/60 text-charcoal hover:border-champagne hover:text-navy'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Separate Image Cards Grid (Ready for 5+ items, no collage) */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, index) => (
            <article
              key={item.id}
              className="reveal group flex flex-col overflow-hidden rounded-sm border border-sand-dark bg-ivory shadow-subtle transition-all duration-300 hover:-translate-y-1 hover:border-champagne/80 hover:shadow-elevated"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View ${item.title} in full screen`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-navy text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy/65 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95"
                  aria-hidden="true"
                />
                <span className="absolute left-3.5 top-3.5 rounded-sm border border-ivory/25 bg-navy/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-light backdrop-blur-sm">
                  {item.tag}
                </span>
                <span className="absolute bottom-3.5 right-3.5 inline-flex h-8 w-8 items-center justify-center rounded-sm bg-ivory/90 text-navy opacity-0 shadow transition-all duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                  {item.category}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                  {item.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/90 p-4 backdrop-blur-sm"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-sm border border-champagne/35 bg-ivory shadow-elevated"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-sand-dark px-5 py-3.5">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                  {activeItem.category} &bull; {activeItem.tag}
                </span>
                <h3 className="font-serif text-2xl font-semibold text-navy">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close image preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-sand-dark text-navy transition-colors hover:bg-sand"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative bg-navy">
              <img
                src={activeItem.image}
                alt={activeItem.imageAlt}
                className="max-h-[68vh] w-full object-contain"
              />
              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-sm border border-ivory/25 bg-navy/75 p-2 text-ivory transition-colors hover:bg-navy"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % filteredItems.length)
                    }
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-sm border border-ivory/25 bg-navy/75 p-2 text-ivory transition-colors hover:bg-navy"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 text-sm text-charcoal/80">
              {activeItem.caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
