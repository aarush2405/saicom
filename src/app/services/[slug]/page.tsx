import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { getService, services } from "@/content/services";
import { site } from "@/content/site";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { Faq } from "@/components/ui/faq";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { TextReveal } from "@/components/motion/text-reveal";
import { ServiceIcon } from "@/components/services/service-icon";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== service.slug);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    provider: { "@type": "Organization", name: site.name, url: site.url },
    areaServed: { "@type": "Country", name: "India" },
    url: `${site.url}/services/${service.slug}`,
  };

  return (
    <>
      <PageHero
        eyebrow="Service"
        lines={[service.title]}
        lede={service.lede}
        breadcrumb={{
          trail: [
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
          ],
          current: service.title,
        }}
      />

      {/* Overview */}
      <section className="bg-paper py-[clamp(5rem,10vw,9rem)]">
        <Container size="wide">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal className="flex items-center gap-3">
                <span aria-hidden className="h-px w-8 bg-gold" />
                <span className="type-eyebrow text-gold-deep">Overview</span>
              </Reveal>
              <Reveal delay={0.1}>
                <span className="mt-8 inline-flex size-14 items-center justify-center rounded-full border border-line bg-paper-tint text-ink">
                  <ServiceIcon name={service.icon} className="size-6" />
                </span>
              </Reveal>
              <Reveal delay={0.16}>
                <div className="mt-10 rounded-[var(--radius-card)] border border-line bg-paper-tint p-6">
                  <p className="type-eyebrow text-ink-300">Suited to</p>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-600">
                    {service.suitedTo}
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="space-y-6 lg:col-span-7">
              {service.overview.map((paragraph, index) => (
                <Reveal key={index} delay={index * 0.06}>
                  <p
                    className={
                      index === 0
                        ? "type-lede text-ink"
                        : "text-[0.9375rem] leading-[1.8] text-ink-600"
                    }
                  >
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Inclusions */}
      <section className="bg-paper-tint py-[clamp(5rem,10vw,9rem)]">
        <Container size="default">
          <Reveal className="flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-gold" />
            <span className="type-eyebrow text-gold-deep">What is included</span>
          </Reveal>

          <RevealGroup step={0.05} className="mt-12 grid gap-x-10 gap-y-1 sm:grid-cols-2">
            {service.inclusions.map((inclusion) => (
              <RevealItem
                key={inclusion}
                className="flex items-start gap-3 border-b border-line py-5"
              >
                <Check className="mt-0.5 size-4 shrink-0 text-gold-deep" strokeWidth={2} aria-hidden />
                <span className="text-[0.9375rem] leading-relaxed text-ink-600">
                  {inclusion}
                </span>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {/* FAQs */}
      <section className="bg-paper py-[clamp(5rem,10vw,9rem)]">
        <Container size="default">
          <Reveal className="flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-gold" />
            <span className="type-eyebrow text-gold-deep">Common questions</span>
          </Reveal>
          <TextReveal
            as="h2"
            lines={["Answers before", "you have to ask."]}
            delay={0.06}
            className="type-display mt-6 text-[length:var(--text-display-sm)] text-ink"
          />
          <Reveal delay={0.15}>
            <Faq items={service.faqs} className="mt-12" />
          </Reveal>
        </Container>
      </section>

      {/* Other services */}
      <section className="bg-paper-tint py-16 lg:py-20">
        <Container size="wide">
          <h2 className="type-eyebrow text-ink-300">Other services</h2>
          <RevealGroup step={0.04} className="mt-8 flex flex-wrap gap-3">
            {others.map((other) => (
              <RevealItem key={other.slug}>
                <Link
                  href={`/services/${other.slug}`}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-paper px-5 py-3 text-[0.875rem] text-ink-600 transition-colors duration-500 hover:border-line-strong hover:text-ink"
                >
                  <ServiceIcon name={other.icon} className="size-4 text-ink-300" />
                  {other.title}
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      <CtaBand
        lines={[`Interested in ${service.title.toLowerCase()}?`, "Send us the device list."]}
        lede="Pricing is quoted against the equipment schedule and the site. Send the list, or let us survey, and we will quote against it."
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
