import { Compass, Layers, Sparkles } from 'lucide-react';

const PILLARS = [
  {
    icon: Compass,
    title: 'Functional Space Planning',
    text: 'Every layout is planned around natural movement, daylight, and everyday practicality.',
  },
  {
    icon: Layers,
    title: 'Quality Material Finishing',
    text: 'Clean joinery, balanced textures, and durable hardware built for daily Indian living.',
  },
  {
    icon: Sparkles,
    title: 'Cohesive Lighting & Tone',
    text: 'Warm ambient lighting and composed palettes that make rooms feel calm and inviting.',
  },
];

export function AboutSection() {
  const aboutImg = `${import.meta.env.BASE_URL}images/modular-kitchen.jpg`;

  return (
    <section id="about" className="bg-ivory py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Architectural Image Frame */}
          <div className="reveal lg:col-span-6">
            <div className="relative rounded-sm border border-sand-dark bg-sand p-3 shadow-subtle sm:p-4">
              <div className="overflow-hidden rounded-sm">
                <img
                  src={aboutImg}
                  alt="Champagne beige modular kitchen with marble backsplash and warm under-cabinet lighting"
                  loading="lazy"
                  className="aspect-[16/11] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1 text-xs tracking-wide text-sage-dark">
                <span>HMS Interiors &bull; Madurai</span>
                <span className="font-medium text-terracotta">Residential &amp; Commercial</span>
              </div>
            </div>
          </div>

          {/* Editorial Copy */}
          <div className="reveal lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sage-dark">
              About HMS Interiors
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-navy sm:text-4xl lg:text-[2.75rem]">
              Interior Design That Feels Like Home
            </h2>
            <div className="mt-5 h-px w-16 bg-champagne" aria-hidden="true" />

            <p className="mt-6 text-base leading-relaxed text-charcoal/85">
              Based in Thathaneri, Madurai, HMS Interiors focuses on creating
              well-proportioned, welcoming interiors that balance visual warmth with
              everyday utility. From modular kitchens and custom wardrobes to false
              ceilings and full-home interior works, every detail is approached with
              care.
            </p>
            <p className="mt-4 text-base leading-relaxed text-charcoal/85">
              We believe great interiors should never feel cluttered or overdone. By
              combining thoughtful storage, clean material finishes, and layered
              lighting, we shape residential and commercial spaces that remain
              comfortable and refined for years to come.
            </p>

            <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-sm border border-sand-dark bg-sand/50 p-4 transition-colors hover:border-champagne/60"
                  >
                    <Icon className="h-5 w-5 text-terracotta" aria-hidden="true" />
                    <h3 className="mt-3 font-serif text-lg font-semibold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-charcoal/75">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
