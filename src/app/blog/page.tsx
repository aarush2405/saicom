import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, PenLine } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { TextReveal } from "@/components/motion/text-reveal";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical guidance on specifying surveillance, access control, fire safety and infrastructure — written by the engineers who install it.",
  alternates: { canonical: "/blog" },
};

/**
 * Blog index.
 *
 * No articles have been written yet, so this is a deliberate empty state rather
 * than filler posts. It sets out the topics genuinely worth covering — each one
 * a question Saicom's engineers answer on the phone every week — and routes
 * readers to the pages that already answer part of it.
 *
 * TODO(client): when articles exist, this becomes the CMS-driven listing from
 * PRD §14 with categories, reading time, search and related articles.
 */

const PLANNED = [
  {
    topic: "How much CCTV storage do you actually need?",
    note: "Working through retention, resolution and frame rate before you buy the recorder.",
    href: "/solutions/cctv",
    hint: "Partly answered on the CCTV page",
  },
  {
    topic: "Conventional or addressable fire alarm?",
    note: "Where the extra cost of addressable pays for itself, and where it does not.",
    href: "/solutions/fire-safety",
    hint: "Partly answered on the Fire & Safety page",
  },
  {
    topic: "Why fingerprint readers fail on a shop floor",
    note: "Choosing between fingerprint, face, palm and card by the environment, not the price.",
    href: "/solutions/access-control",
    hint: "Partly answered on the Access Control page",
  },
  {
    topic: "Surveillance drives versus desktop drives",
    note: "What continuous write does to a drive that was never designed for it.",
    href: "/solutions/networking",
    hint: "Partly answered on the Networking page",
  },
  {
    topic: "Comprehensive or non-comprehensive AMC?",
    note: "How to choose between predictable annual cost and lower overall spend.",
    href: "/services/amc",
    hint: "Partly answered on the AMC page",
  },
  {
    topic: "Moving from analog EPABX to IP without replacing everything",
    note: "Running hybrid, and migrating department by department.",
    href: "/solutions/telecom",
    hint: "Partly answered on the Telecom page",
  },
];

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        lines={["Notes from", "the field."]}
        lede="Practical guidance on specifying and maintaining security and infrastructure — the questions our engineers answer on the phone every week."
        breadcrumb={{ trail: [{ label: "Home", href: "/" }], current: "Insights" }}
      />

      <section className="bg-paper py-[clamp(5rem,10vw,9rem)]">
        <Container size="default">
          <Reveal>
            <div className="rounded-[var(--radius-card)] border border-line bg-paper-tint p-8 lg:p-12">
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-gold/12 text-gold-deep">
                <PenLine className="size-5" strokeWidth={1.5} aria-hidden />
              </span>
              <h2 className="mt-7 font-display text-[length:var(--text-display-sm)] font-light leading-tight text-ink">
                The first articles are being written.
              </h2>
              <p className="mt-5 max-w-2xl text-[0.9375rem] leading-[1.8] text-ink-600">
                We would rather publish six pieces that genuinely help you specify a
                system than thirty that repeat a manufacturer&rsquo;s brochure. Below is
                what is being written first. Several of these questions are already
                answered in part on the solution and service pages — those links go
                straight there.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-paper-tint py-[clamp(5rem,10vw,9rem)]">
        <Container size="wide">
          <Reveal className="flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-gold" />
            <span className="type-eyebrow text-gold-deep">In progress</span>
          </Reveal>

          <TextReveal
            as="h2"
            lines={["Six questions worth", "a proper answer."]}
            delay={0.06}
            className="type-display mt-6 max-w-3xl text-[length:var(--text-display-sm)] text-ink"
          />

          <RevealGroup step={0.05} className="mt-14 grid gap-4 md:grid-cols-2">
            {PLANNED.map((item, index) => (
              <RevealItem key={item.topic}>
                <Link
                  href={item.href}
                  className="group flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-paper p-8 transition-[transform,box-shadow,border-color] duration-700 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-transparent hover:shadow-[var(--shadow-lifted)]"
                >
                  <span className="flex items-center justify-between">
                    <span className="type-eyebrow text-ink-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <ArrowUpRight
                      className="size-4 text-ink-300 opacity-0 transition-all duration-500 group-hover:text-gold-deep group-hover:opacity-100"
                      aria-hidden
                    />
                  </span>

                  <h3 className="mt-7 font-display text-[1.5rem] font-light leading-tight text-ink">
                    {item.topic}
                  </h3>
                  <p className="mt-3 flex-1 text-[0.875rem] leading-relaxed text-ink-400">
                    {item.note}
                  </p>
                  <span className="mt-6 text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-gold-deep">
                    {item.hint} →
                  </span>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      <CtaBand
        lines={["Have a question we", "have not covered?"]}
        lede="Ask it. If it comes up more than once, it becomes the next article — and you get the answer immediately either way."
        primary={{ label: "Ask an engineer", href: "/contact?intent=question" }}
        secondary={{ label: "Browse solutions", href: "/solutions" }}
      />
    </>
  );
}
