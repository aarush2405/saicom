import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileText, ShieldCheck } from "lucide-react";
import { industries } from "@/content/industries";
import { solutions } from "@/content/solutions";
import { clients } from "@/content/partners";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { ButtonLink } from "@/components/ui/button";
import { LogoMarquee } from "@/components/ui/logo-marquee";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { TextReveal } from "@/components/motion/text-reveal";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Saicom Technologies has delivered security, surveillance, fire safety and infrastructure across government, banking, healthcare, education, residential and commercial premises in Mumbai and beyond.",
  alternates: { canonical: "/projects" },
};

/**
 * Projects page.
 *
 * Saicom has not supplied documented case studies, photographs or client
 * permissions. Rather than invent them, this page presents what can be
 * evidenced — the sectors served, the disciplines delivered, and the client
 * logos already carried on the current site — and routes serious enquiries to
 * a reference request.
 *
 * TODO(client): supply 6–10 documented projects (sector, location, scope,
 * equipment, photographs, and written permission to publish) and this becomes
 * the filterable portfolio described in PRD §11.
 */
export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        lines={["Two decades of", "installations."]}
        lede="Saicom has delivered surveillance, access control, fire safety, telecom and infrastructure across government departments, banks, hospitals, schools, housing societies and commercial premises."
        breadcrumb={{ trail: [{ label: "Home", href: "/" }], current: "Projects" }}
        meta={[
          { term: "Sectors", detail: String(industries.length) },
          { term: "Disciplines", detail: String(solutions.length) },
          { term: "Since", detail: "2005" },
        ]}
      />

      {/* Why the detail is not published */}
      <section className="bg-paper py-[clamp(5rem,10vw,9rem)]">
        <Container size="default">
          <Reveal>
            <div className="rounded-[var(--radius-card)] border border-line bg-paper-tint p-8 lg:p-12">
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-gold/12 text-gold-deep">
                <ShieldCheck className="size-5" strokeWidth={1.5} aria-hidden />
              </span>
              <h2 className="mt-7 font-display text-[length:var(--text-display-sm)] font-light leading-tight text-ink">
                We do not publish site details.
              </h2>
              <div className="mt-6 space-y-4 text-[0.9375rem] leading-[1.8] text-ink-600">
                <p>
                  A security installation is a map of a building&rsquo;s weak points.
                  Publishing camera positions, access layouts or panel locations for a
                  bank branch, a government office or a housing society would work
                  against the client who paid for it.
                </p>
                <p>
                  So this page does not carry a gallery. What we will do is put you in
                  touch with clients in your sector, and walk you through comparable work
                  in person — including the parts that were difficult.
                </p>
              </div>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href="/contact?intent=references" variant="primary">
                  Request references
                  <ArrowUpRight
                    className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden
                  />
                </ButtonLink>
                <ButtonLink href="/contact?intent=survey" variant="outline">
                  Book a site walk
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Where we have worked */}
      <section className="bg-paper-tint py-[clamp(5rem,10vw,9rem)]">
        <Container size="wide">
          <Reveal className="flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-gold" />
            <span className="type-eyebrow text-gold-deep">Where we have worked</span>
          </Reveal>

          <TextReveal
            as="h2"
            lines={["Nine sectors, and", "the reasons they differ."]}
            delay={0.06}
            className="type-display mt-6 max-w-3xl text-[length:var(--text-display-sm)] text-ink"
          />

          <RevealGroup step={0.04} className="mt-14 border-t border-line">
            {industries.map((industry, index) => (
              <RevealItem key={industry.slug} className="border-b border-line">
                <Link
                  href={`/industries/${industry.slug}`}
                  className="group flex items-center gap-6 py-6"
                >
                  <span className="type-eyebrow w-10 shrink-0 text-ink-300 transition-colors duration-500 group-hover:text-gold-deep">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 font-display text-[clamp(1.5rem,3vw,2.25rem)] font-light leading-none text-ink">
                    {industry.title}
                  </span>
                  <span className="hidden max-w-sm text-right text-[0.8125rem] leading-relaxed text-ink-400 lg:block">
                    {industry.note}
                  </span>
                  <ArrowUpRight
                    className="size-5 shrink-0 text-ink-300 transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-deep"
                    aria-hidden
                  />
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {/* Clients */}
      <section className="relative overflow-hidden bg-ink py-20 text-white lg:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(55% 60% at 50% 0%, rgba(198,161,91,0.14), transparent 68%)",
          }}
        />
        <Container size="wide" className="relative">
          <Reveal className="flex flex-col items-center gap-4 text-center">
            <h2 className="type-eyebrow text-gold-bright">Organisations we serve</h2>
            <p className="max-w-xl text-[0.9375rem] leading-relaxed text-white/50">
              Government departments, nationalised and co-operative banks, hospitals,
              schools, developers and housing societies.
            </p>
          </Reveal>
        </Container>
        <LogoMarquee items={clients} duration={48} reverse tone="ink" className="relative mt-14" />
      </section>

      {/* Scope of a typical engagement */}
      <section className="bg-paper py-[clamp(5rem,10vw,9rem)]">
        <Container size="wide">
          <Reveal className="flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-gold" />
            <span className="type-eyebrow text-gold-deep">What a project covers</span>
          </Reveal>

          <RevealGroup step={0.05} className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {solutions.slice(0, 8).map((solution) => (
              <RevealItem key={solution.slug}>
                <Link
                  href={`/solutions/${solution.slug}`}
                  className="group flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-paper p-6 transition-[transform,border-color,box-shadow] duration-700 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-transparent hover:shadow-[var(--shadow-premium)]"
                >
                  <h3 className="font-display text-[1.25rem] font-light leading-tight text-ink">
                    {solution.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[0.8125rem] leading-relaxed text-ink-400">
                    {solution.capabilities.slice(0, 3).join(" · ")}
                  </p>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.2}>
            <p className="mt-12 flex items-start gap-2.5 text-[0.8125rem] leading-relaxed text-ink-400">
              <FileText className="mt-0.5 size-4 shrink-0 text-ink-300" aria-hidden />
              Documented case studies with photographs are being prepared with client
              permission. In the meantime, references are available on request.
            </p>
          </Reveal>
        </Container>
      </section>

      <CtaBand
        lines={["Planning something", "comparable?"]}
        lede="Tell us the site and the sector. We will connect you with a client who had the same problem."
        primary={{ label: "Request references", href: "/contact?intent=references" }}
      />
    </>
  );
}
