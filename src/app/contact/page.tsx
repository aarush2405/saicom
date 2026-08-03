import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { contact, site, addressOneLine } from "@/content/site";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { EnquiryForm } from "@/components/contact/enquiry-form";

export const metadata: Metadata = {
  title: "Contact",
  description: `Speak to Saicom Technologies — ${contact.phone}, ${contact.email}. Office at ${contact.address.city}. ${contact.hours}.`,
  alternates: { canonical: "/contact" },
};

/** Google Maps embed for the Mulund office. Query-based, so no API key needed. */
const MAP_QUERY = encodeURIComponent(
  `${site.name}, ${contact.address.line1}, ${contact.address.line2}, ${contact.address.city}, ${contact.address.pin}`,
);

type SearchParams = { searchParams: Promise<{ intent?: string; product?: string }> };

export default async function ContactPage({ searchParams }: SearchParams) {
  const { intent, product } = await searchParams;

  /** Deep links from the site carry context; reflect it back so it is not lost. */
  const contextLine =
    product
      ? `Enquiry about ${product.replace(/-/g, " ")}`
      : intent === "quote"
        ? "Request a quotation"
        : intent === "survey"
          ? "Request a site survey"
          : intent === "references"
            ? "Request client references"
            : null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    description: site.descriptor,
    url: `${site.url}/contact`,
    telephone: contact.phone,
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${contact.address.line1}, ${contact.address.line2}`,
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      postalCode: contact.address.pin,
      addressCountry: "IN",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "18:30",
    },
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        lines={["We are here to help", "and answer any question."]}
        lede="A site walk and a written specification, at no cost. Tell us what the premises has to protect and we will come back with a shortlist and a figure."
        breadcrumb={{ trail: [{ label: "Home", href: "/" }], current: "Contact" }}
      />

      <section className="bg-paper py-[clamp(4rem,8vw,7rem)]">
        <Container size="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Details */}
            <div className="lg:col-span-4">
              <Reveal className="flex items-center gap-3">
                <span aria-hidden className="h-px w-8 bg-gold" />
                <span className="type-eyebrow text-gold-deep">Contact info</span>
              </Reveal>

              <Reveal delay={0.08}>
                <p className="mt-8 font-display text-[1.75rem] font-light leading-tight text-ink">
                  {site.name}
                </p>
                <p className="mt-2 text-[0.875rem] leading-relaxed text-ink-400">
                  {site.descriptor}
                </p>
              </Reveal>

              <ul className="mt-10 space-y-6">
                <ContactRow icon={<MapPin className="size-4" />} label="Office">
                  <address className="not-italic leading-relaxed text-ink-600">
                    {contact.address.line1}
                    <br />
                    {contact.address.line2}
                    <br />
                    {contact.address.city} – {contact.address.pin}
                  </address>
                </ContactRow>

                <ContactRow icon={<Phone className="size-4" />} label="Telephone">
                  <a
                    href={contact.phoneHref}
                    className="text-ink transition-colors hover:text-gold-deep"
                  >
                    {contact.phone}
                  </a>
                </ContactRow>

                <ContactRow icon={<MessageCircle className="size-4" />} label="WhatsApp">
                  <a
                    href={contact.whatsappHref}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-ink transition-colors hover:text-gold-deep"
                  >
                    Message us
                  </a>
                </ContactRow>

                <ContactRow icon={<Mail className="size-4" />} label="Email">
                  <a
                    href={contact.emailHref}
                    className="text-ink transition-colors hover:text-gold-deep"
                  >
                    {contact.email}
                  </a>
                </ContactRow>

                <ContactRow icon={<Clock className="size-4" />} label="Business hours">
                  <span className="text-ink-600">{contact.hours}</span>
                </ContactRow>
              </ul>
            </div>

            {/* Form */}
            <div className="lg:col-span-8">
              {contextLine && (
                <Reveal>
                  <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-[0.8125rem] font-medium capitalize text-gold-deep">
                    {contextLine}
                  </p>
                </Reveal>
              )}
              <Reveal delay={0.1}>
                <EnquiryForm defaultInterest={intent === "quote" ? undefined : undefined} />
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Map */}
      <section className="bg-paper-tint py-[clamp(4rem,8vw,7rem)]">
        <Container size="wide">
          <Reveal className="flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-gold" />
            <span className="type-eyebrow text-gold-deep">Come visit us</span>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 overflow-hidden rounded-[var(--radius-card)] border border-line bg-paper">
              <iframe
                title={`Map showing ${site.name} at ${addressOneLine}`}
                src={`https://www.google.com/maps?q=${MAP_QUERY}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[22rem] w-full border-0 lg:h-[28rem]"
              />
              <div className="flex flex-col gap-4 border-t border-line p-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[0.875rem] leading-relaxed text-ink-600">
                  {addressOneLine}
                </p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="shrink-0 text-[0.8125rem] font-medium text-ink transition-colors hover:text-gold-deep"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-4">
      <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-gold/12 text-gold-deep">
        {icon}
      </span>
      <span className="flex-1">
        <span className="type-eyebrow block text-ink-300">{label}</span>
        <span className="mt-1.5 block text-[0.9375rem]">{children}</span>
      </span>
    </li>
  );
}
