import { type FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
  AlertCircle,
} from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/siteData';

interface ContactSectionProps {
  preselectedService: string;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    service: SERVICES[0].title,
    message: '',
  });
  const [status, setStatus] = useState<{
    type: 'idle' | 'error' | 'opened';
    text: string;
  }>({ type: 'idle', text: '' });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const buildSummaryText = () =>
    [
      `Interior Design Enquiry - ${BUSINESS_INFO.name}`,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Email: ${form.email.trim()}`,
      `Service Required: ${form.service}`,
      `Message:`,
      form.message.trim(),
    ].join('\n');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.name.trim() || !form.phone.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({
        type: 'error',
        text: 'Please complete your name, phone number, email address, and project message.',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      setStatus({
        type: 'error',
        text: 'Please enter a valid email address.',
      });
      return;
    }

    // Open a prefilled WhatsApp conversation only after the visitor submits the form.
    // There is intentionally no floating WhatsApp button anywhere on the page.
    const message = encodeURIComponent(buildSummaryText());
    const whatsappUrl = `https://wa.me/919600295039?text=${message}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setStatus({
      type: 'opened',
      text: 'WhatsApp has been opened with your enquiry prepared. Review the message and tap Send in WhatsApp to submit it. You can also copy the enquiry below or call us directly at +91 96002 95039.',
    });
  };

  const handleCopyEnquiry = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setStatus({
        type: 'error',
        text: 'Could not copy automatically. Please call +91 96002 95039 directly.',
      });
    }
  };

  return (
    <section id="contact" className="bg-ivory py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sage-dark">
            Contact Us
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-navy sm:text-4xl lg:text-[2.75rem]">
            Start a Conversation About Your Space
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
            Reach out to discuss your residential or commercial interior requirements in
            Madurai.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Contact Details & Map */}
          <div className="reveal flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="space-y-6 rounded-sm border border-sand-dark bg-sand/50 p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-navy text-champagne">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sage-dark">
                    Phone
                  </p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="mt-1 inline-block font-serif text-2xl font-semibold text-navy transition-colors hover:text-terracotta"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="hairline-gold" aria-hidden="true" />

              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-navy text-champagne">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sage-dark">
                    Studio Address
                  </p>
                  <address className="mt-1 text-sm not-italic leading-relaxed text-charcoal/85">
                    {BUSINESS_INFO.address}
                  </address>
                  <a
                    href={BUSINESS_INFO.mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy transition-colors hover:text-terracotta"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Map Embed */}
            <div className="overflow-hidden rounded-sm border border-sand-dark bg-sand shadow-subtle">
              <iframe
                title="HMS Interiors Madurai Location Map"
                src={BUSINESS_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0"
              />
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="reveal lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-sm border border-sand-dark bg-ivory p-6 shadow-subtle sm:p-8 lg:p-10"
            >
              <div className="mb-6 flex items-center gap-3 border-b border-sand-dark pb-4">
                <Mail className="h-5 w-5 text-terracotta" aria-hidden="true" />
                <h3 className="font-serif text-2xl font-semibold text-navy">
                  Request a Consultation
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal/80"
                  >
                    Full Name <span className="text-terracotta">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className="mt-2 w-full rounded-sm border border-sand-dark bg-ivory px-3.5 py-2.5 text-sm text-navy placeholder:text-charcoal/40 focus:border-champagne focus:outline-none focus:ring-1 focus:ring-champagne"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal/80"
                  >
                    Phone Number <span className="text-terracotta">*</span>
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-2 w-full rounded-sm border border-sand-dark bg-ivory px-3.5 py-2.5 text-sm text-navy placeholder:text-charcoal/40 focus:border-champagne focus:outline-none focus:ring-1 focus:ring-champagne"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal/80"
                  >
                    Email Address <span className="text-terracotta">*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-sm border border-sand-dark bg-ivory px-3.5 py-2.5 text-sm text-navy placeholder:text-charcoal/40 focus:border-champagne focus:outline-none focus:ring-1 focus:ring-champagne"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-service"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal/80"
                  >
                    Service Required
                  </label>
                  <select
                    id="enquiry-service"
                    name="service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="mt-2 w-full rounded-sm border border-sand-dark bg-ivory px-3.5 py-2.5 text-sm text-navy focus:border-champagne focus:outline-none focus:ring-1 focus:ring-champagne"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="enquiry-message"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal/80"
                >
                  Project Details <span className="text-terracotta">*</span>
                </label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share your space type, location in Madurai, and what you would like designed..."
                  className="mt-2 w-full rounded-sm border border-sand-dark bg-ivory px-3.5 py-2.5 text-sm text-navy placeholder:text-charcoal/40 focus:border-champagne focus:outline-none focus:ring-1 focus:ring-champagne"
                />
              </div>

              {status.type !== 'idle' && (
                <div
                  role="status"
                  className={`mt-5 flex items-start gap-3 rounded-sm border p-4 text-sm ${
                    status.type === 'error'
                      ? 'border-terracotta/40 bg-terracotta/10 text-charcoal'
                      : 'border-sage/40 bg-sage-tint text-navy'
                  }`}
                >
                  {status.type === 'error' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage-dark" />
                  )}
                  <div className="space-y-2">
                    <p>{status.text}</p>
                    {status.type === 'opened' && (
                      <button
                        type="button"
                        onClick={handleCopyEnquiry}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-navy underline underline-offset-4 hover:text-terracotta"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        <span>{copied ? 'Copied to clipboard' : 'Copy enquiry summary'}</span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-navy px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-navy-light focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                >
                  <Send className="h-3.5 w-3.5 text-champagne" aria-hidden="true" />
                  <span>Continue on WhatsApp</span>
                </button>

                <span className="text-xs text-charcoal/65">
                  Or call directly:{' '}
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-semibold text-navy hover:text-terracotta"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
