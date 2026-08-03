import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { solutions } from "@/content/solutions";
import { process } from "@/content/company";
import { productCount, categoryCount } from "@/content/catalogue";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { RevealGroup, RevealItem, Reveal } from "@/components/motion/reveal";
import { SolutionIcon } from "@/components/solutions/solution-icon";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Eight disciplines from one accountable partner: CCTV and surveillance, fire and safety, access control, gate and perimeter, networking and IT, automation and AV, time and attendance, and EPABX and telecom.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        lines={["Eight disciplines.", "One accountable partner."]}
        lede="Most sites need three or four of these at once. Saicom specifies, installs and maintains all eight in-house, so there is no gap between vendors for a problem to fall through."
        breadcrumb={{ trail: [{ label: "Home", href: "/" }], current: "Solutions" }}
        meta={[
          { term: "Disciplines", detail: String(solutions.length) },
          { term: "Products", detail: String(productCount) },
          { term: "Categories", detail: String(categoryCount) },
        ]}
      />

      <section className="bg-paper py-[clamp(5rem,10vw,9rem)]">
        <Container size="wide">
          <RevealGroup step={0.06} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((solution) => (
              <RevealItem
                key={solution.slug}
                className={solution.featured ? "lg:col-span-2" : undefined}
              >
                <Link
                  href={`/solutions/${solution.slug}`}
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
                      <SolutionIcon name={solution.icon} className="size-5" />
                    </span>
                    <ArrowUpRight
                      className="size-5 -translate-x-1 translate-y-1 text-ink-300 opacity-0 transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-gold-deep group-hover:opacity-100"
                      aria-hidden
                    />
                  </span>

                  <h2 className="relative mt-9 font-display text-[length:var(--text-display-sm)] font-light leading-[1.05] text-ink">
                    {solution.title}
                  </h2>

                  <p className="relative mt-4 flex-1 text-[0.9375rem] leading-relaxed text-ink-400">
                    {solution.summary}
                  </p>

                  <ul className="relative mt-7 flex flex-wrap gap-2 pt-1">
                    {solution.capabilities.map((capability) => (
                      <li
                        key={capability}
                        className="rounded-full border border-line px-3 py-1.5 text-[0.6875rem] font-medium text-ink-400 transition-colors duration-500 group-hover:border-line-strong group-hover:text-ink-600"
                      >
                        {capability}
                      </li>
                    ))}
                  </ul>

                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
                  />
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {/* How we work */}
      <section className="bg-paper-tint py-[clamp(5rem,10vw,9rem)]">
        <Container size="wide">
          <Reveal className="flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-gold" />
            <span className="type-eyebrow text-gold-deep">How we work</span>
          </Reveal>

          <RevealGroup step={0.06} className="mt-12 grid gap-8 md:grid-cols-5">
            {process.map((stage) => (
              <RevealItem key={stage.step}>
                <p className="type-eyebrow text-ink-300">{stage.step}</p>
                <h3 className="mt-3 font-display text-[1.75rem] font-light leading-none text-ink">
                  {stage.title}
                </h3>
                <p className="mt-4 text-[0.875rem] leading-relaxed text-ink-400">
                  {stage.body}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
