import type { Metadata } from "next";
import Image from "next/image";
import { brands } from "@/content/partners";
import { productGroups } from "@/content/catalogue";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { TextReveal } from "@/components/motion/text-reveal";

export const metadata: Metadata = {
  title: "Brands",
  description: `Saicom Technologies holds direct partnerships with ${brands.length} manufacturers across surveillance, access control, fire safety, networking and telecom.`,
  alternates: { canonical: "/brands" },
};

export default function BrandsPage() {
  return (
    <>
      <PageHero
        eyebrow="Brand partners"
        lines={["The manufacturers", "behind the work."]}
        lede="Saicom holds direct partnerships with the manufacturers it deploys. That is why warranty claims, firmware and spares are handled by us rather than passed back to you."
        breadcrumb={{ trail: [{ label: "Home", href: "/" }], current: "Brands" }}
        meta={[
          { term: "Brand partners", detail: String(brands.length) },
          { term: "Catalogues", detail: String(productGroups.length) },
        ]}
      />

      <section className="bg-paper py-[clamp(5rem,10vw,9rem)]">
        <Container size="wide">
          <RevealGroup
            step={0.03}
            className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-3 lg:grid-cols-4"
          >
            {brands.map((brand) => (
              <RevealItem
                key={brand.slug}
                className="group flex flex-col items-center justify-center gap-5 bg-paper p-8 transition-colors duration-500 hover:bg-paper-tint"
              >
                <span className="flex h-16 w-full items-center justify-center">
                  <Image
                    src={brand.logo}
                    alt={brand.name}
                    width={brand.width}
                    height={brand.height}
                    loading="lazy"
                    sizes="220px"
                    className="max-h-full w-auto max-w-[10rem] object-contain opacity-75 grayscale transition-[filter,opacity] duration-500 group-hover:opacity-100 group-hover:grayscale-0"
                  />
                </span>
                <span className="text-center text-[0.75rem] font-medium tracking-[0.02em] text-ink-400 transition-colors duration-500 group-hover:text-ink">
                  {brand.name}
                </span>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.2}>
            <p className="mt-10 max-w-3xl text-[0.8125rem] leading-relaxed text-ink-400">
              All manufacturer names and logos are the property of their respective
              owners and appear here to identify the equipment Saicom Technologies
              supplies and services.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* What a direct partnership actually buys you */}
      <section className="bg-paper-tint py-[clamp(5rem,10vw,9rem)]">
        <Container size="wide">
          <Reveal className="flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-gold" />
            <span className="type-eyebrow text-gold-deep">Why it matters</span>
          </Reveal>

          <TextReveal
            as="h2"
            lines={["A partnership is a", "service channel, not a badge."]}
            delay={0.06}
            className="type-display mt-6 max-w-3xl text-[length:var(--text-display-sm)] text-ink"
          />

          <RevealGroup
            step={0.06}
            className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
          >
            {[
              {
                title: "Warranty handled here",
                body: "Claims go through us to the manufacturer. You are not left arguing with a distributor.",
              },
              {
                title: "Genuine spares",
                body: "Replacement parts sourced through the official channel, not a grey market.",
              },
                {
                title: "Firmware and updates",
                body: "Access to current firmware, so a known bug does not sit on your system for a year.",
              },
              {
                title: "Technical escalation",
                body: "A route to manufacturer engineering when a fault is beyond field diagnosis.",
              },
            ].map((item) => (
              <RevealItem key={item.title} className="bg-paper p-8">
                <h3 className="font-display text-[1.375rem] font-light leading-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-[0.875rem] leading-relaxed text-ink-400">
                  {item.body}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      <CtaBand
        lines={["Standardised on a brand?", "We probably carry it."]}
        lede="If your estate is already built on a particular manufacturer, tell us — matching what you have is usually cheaper than replacing it."
      />
    </>
  );
}
