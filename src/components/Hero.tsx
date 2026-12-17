import { ArrowRight, Calendar } from 'lucide-react';

export function Hero() {
  const heroImg = `${import.meta.env.BASE_URL}images/bedroom-suite.jpg`;

  return (
    <section
      id="home"
      className="relative flex min-h-[88vh] items-center overflow-hidden bg-navy pt-20"
    >
      {/* Background Image */}
      <img
        src={heroImg}
        alt="Warm luxury bedroom interior with chevron wood ceiling and cove lighting"
        className="absolute inset-0 h-full w-full object-cover object-center"
        fetchPriority="high"
      />

      {/* Refined Midnight Navy Architectural Overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/75 to-navy/50"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-navy/40"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-3 rounded-sm border border-champagne/40 bg-navy/60 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-champagne" aria-hidden="true" />
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-champagne-light">
              Madurai, Tamil Nadu &bull; Interior Decorator
            </span>
          </div>

          <h1 className="font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-ivory sm:text-5xl lg:text-6xl">
            Spaces Designed Around the Way You Live.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-sand/90 sm:text-lg">
            Thoughtful interior design and quality interior works for beautiful,
            functional spaces in Madurai.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-champagne px-6 py-3.5 text-sm font-semibold tracking-wide text-navy shadow-elevated transition-all hover:bg-champagne-light focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
            >
              <span>Explore Our Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2.5 rounded-sm border border-ivory/35 bg-navy/50 px-6 py-3.5 text-sm font-semibold tracking-wide text-ivory backdrop-blur-sm transition-all hover:border-champagne hover:bg-navy/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
            >
              <Calendar className="h-4 w-4 text-champagne" aria-hidden="true" />
              <span>Request a Consultation</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
