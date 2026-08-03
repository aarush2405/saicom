import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/services";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ServiceIcon } from "@/components/services/service-icon";

export const metadata: Metadata = {
  title: "Services",
  description:
    "New installations, call-basis visits and Annual Maintenance Contracts, plus buy-back, exchange and rental schemes across all brands.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        lines={["The part that starts", "after the invoice."]}
        lede="Saicom undertakes new installations, call-basis visits and Annual Maintenance Contracts, and offers buy-back, exchange and rental schemes across all brands."
        breadcrumb={{ trail: [{ label: "Home", href: "/" }], current: "Services" }}
        meta={[{ term: "Service lines", detail: String(services.length) }]}
      />

      <section className="bg-paper py-[clamp(5rem,10vw,9rem)]">
        <Container size="wide">
          <RevealGroup step={0.06} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <RevealItem key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-paper p-8 transition-[transform,box-shadow,border-color] duration-700 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-transparent hover:shadow-[var(--shadow-lifted)] lg:p-10"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(90% 70% at 12% 0%, rgba(198,161,91,0.16), transparent 62%)",
                    }}
                  />

                  <span className="relative flex items-start justify-between">
                    <span className="inline-flex size-12 items-center justify-center rounded-full border border-line bg-paper-tint text-ink transition-colors duration-500 group-hover:border-gold/40 group-hover:bg-gold/10 group-hover:text-gold-deep">
                      <ServiceIcon name={service.icon} className="size-5" />
                    </span>
                    <ArrowUpRight
                      className="size-5 -translate-x-1 translate-y-1 text-ink-300 opacity-0 transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-gold-deep group-hover:opacity-100"
                      aria-hidden
                    />
                  </span>

                  <h2 className="relative mt-9 font-display text-[1.75rem] font-light leading-tight text-ink">
                    {service.title}
                  </h2>
                  <p className="relative mt-4 flex-1 text-[0.9375rem] leading-relaxed text-ink-400">
                    {service.summary}
                  </p>

                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
                  />
                </Link>
              </RevealItem>
            ))}

            {/* Support is a page rather than a commercial service line. */}
            <RevealItem>
              <Link
                href="/support"
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border border-line bg-ink p-8 text-white transition-[transform,box-shadow] duration-700 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:shadow-[var(--shadow-lifted)] lg:p-10"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(80% 70% at 20% 100%, rgba(198,161,91,0.24), transparent 65%)",
                  }}
                />
                <span className="relative flex items-start justify-between">
                  <span className="inline-flex size-12 items-center justify-center rounded-full border border-white/20 text-white">
                    <ServiceIcon name="LifeBuoy" className="size-5" />
                  </span>
                  <ArrowUpRight
                    className="size-5 text-white/40 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-bright"
                    aria-hidden
                  />
                </span>
                <span className="relative mt-16">
                  <h2 className="font-display text-[1.75rem] font-light leading-tight text-white">
                    Support
                  </h2>
                  <p className="mt-4 text-[0.9375rem] leading-relaxed text-white/55">
                    Report a fault, reach the service desk, or check what your contract
                    covers.
                  </p>
                </span>
              </Link>
            </RevealItem>
          </RevealGroup>

          <Reveal delay={0.2}>
            <p className="mt-12 max-w-3xl text-[0.875rem] leading-relaxed text-ink-400">
              Pricing for installation, AMC, rental and buy-back is quoted against the
              equipment schedule and the site — there is no useful list price. Send the
              device list, or let us survey, and we will quote against it.
            </p>
          </Reveal>
        </Container>
      </section>

      <CtaBand
        lines={["Already have a system?", "We will take it on."]}
        lede="Saicom services installations put in by other companies. We survey first, tell you honestly what is serviceable, and quote against that."
        primary={{ label: "Request a survey", href: "/contact?intent=survey" }}
        secondary={{ label: "Support", href: "/support" }}
      />
    </>
  );
}
