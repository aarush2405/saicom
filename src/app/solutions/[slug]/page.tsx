import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { getSolution, solutions } from "@/content/solutions";
import { industries } from "@/content/industries";
import { process } from "@/content/company";
import { getProductsByCategories } from "@/content/catalogue";
import { site } from "@/content/site";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { Faq } from "@/components/ui/faq";
import { ButtonLink } from "@/components/ui/button";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { TextReveal } from "@/components/motion/text-reveal";
import { ProductCard } from "@/components/products/product-card";
import { SolutionIcon } from "@/components/solutions/solution-icon";

export function generateStaticParams() {
  return solutions.map((solution) => ({ slug: solution.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return {};

  return {
    title: solution.title,
    description: solution.summary,
    alternates: { canonical: `/solutions/${solution.slug}` },
  };
}

export default async function SolutionPage({ params }: Params) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  const relatedProducts = getProductsByCategories(solution.catalogueCategories, 8);
  const others = solutions.filter((s) => s.slug !== solution.slug);

  /** Industries whose page lists this solution — derived, never hand-listed. */
  const relevantIndustries = industries.filter((industry) =>
    industry.solutionSlugs.includes(solution.slug),
  );

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: solution.title,
    description: solution.summary,
    serviceType: solution.title,
    provider: { "@type": "Organization", name: site.name, url: site.url },
    areaServed: { "@type": "Country", name: "India" },
    url: `${site.url}/solutions/${solution.slug}`,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: solution.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <PageHero
        eyebrow="Solution"
        lines={[solution.title]}
        lede={solution.lede}
        breadcrumb={{
          trail: [
            { label: "Home", href: "/" },
            { label: "Solutions", href: "/solutions" },
          ],
          current: solution.title,
        }}
      >
        <Reveal delay={0.45}>
          <ul className="mt-12 flex flex-wrap gap-2">
            {solution.capabilities.map((capability) => (
              <li
                key={capability}
                className="rounded-full border border-white/20 px-4 py-2 text-[0.75rem] font-medium text-white/70"
              >
                {capability}
              </li>
            ))}
          </ul>
        </Reveal>
      </PageHero>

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
                  <SolutionIcon name={solution.icon} className="size-6" />
                </span>
              </Reveal>
            </div>

            <div className="space-y-6 lg:col-span-7">
              {solution.overview.map((paragraph, index) => (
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

      {/* Benefits */}
      <section className="bg-paper-tint py-[clamp(5rem,10vw,9rem)]">
        <Container size="wide">
          <Reveal className="flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-gold" />
            <span className="type-eyebrow text-gold-deep">What you get</span>
          </Reveal>

          <RevealGroup
            step={0.06}
            className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2"
          >
            {solution.benefits.map((benefit) => (
              <RevealItem key={benefit.title} className="bg-paper p-8 lg:p-10">
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-gold/12 text-gold-deep">
                  <Check className="size-4" strokeWidth={2} aria-hidden />
                </span>
                <h2 className="mt-6 font-display text-[1.5rem] font-light leading-tight text-ink">
                  {benefit.title}
                </h2>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-400">
                  {benefit.body}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {/* Process */}
      <section className="bg-paper py-[clamp(5rem,10vw,9rem)]">
        <Container size="wide">
          <Reveal className="flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-gold" />
            <span className="type-eyebrow text-gold-deep">How we deliver it</span>
          </Reveal>

          <RevealGroup step={0.06} className="mt-12 grid gap-8 md:grid-cols-5">
            {process.map((stage) => (
              <RevealItem key={stage.step} className="border-t border-line pt-6">
                <p className="type-eyebrow text-ink-300">{stage.step}</p>
                <h3 className="mt-3 font-display text-[1.625rem] font-light leading-none text-ink">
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

      {/* Products used */}
      {relatedProducts.length > 0 && (
        <section className="bg-paper-tint py-[clamp(5rem,10vw,9rem)]">
          <Container size="wide">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Reveal className="flex items-center gap-3">
                  <span aria-hidden className="h-px w-8 bg-gold" />
                  <span className="type-eyebrow text-gold-deep">Products used</span>
                </Reveal>
                <TextReveal
                  as="h2"
                  lines={["Equipment we specify", "for this discipline."]}
                  delay={0.06}
                  className="type-display mt-6 text-[length:var(--text-display-sm)] text-ink"
                />
              </div>
              <Reveal delay={0.12}>
                <ButtonLink href="/products" variant="outline">
                  Full catalogue
                  <ArrowUpRight
                    className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden
                  />
                </ButtonLink>
              </Reveal>
            </div>

            <RevealGroup
              step={0.04}
              className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4"
            >
              {relatedProducts.map((product) => (
                <RevealItem key={product.slug}>
                  <ProductCard product={product} />
                </RevealItem>
              ))}
            </RevealGroup>
          </Container>
        </section>
      )}

      {/* Industries */}
      {relevantIndustries.length > 0 && (
        <section className="bg-paper py-[clamp(5rem,10vw,9rem)]">
          <Container size="wide">
            <Reveal className="flex items-center gap-3">
              <span aria-hidden className="h-px w-8 bg-gold" />
              <span className="type-eyebrow text-gold-deep">Where it applies</span>
            </Reveal>

            <RevealGroup step={0.05} className="mt-10 flex flex-wrap gap-3">
              {relevantIndustries.map((industry) => (
                <RevealItem key={industry.slug}>
                  <Link
                    href={`/industries/${industry.slug}`}
                    className="group inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-[0.875rem] font-medium text-ink-600 transition-colors duration-500 hover:border-ink hover:bg-ink hover:text-white"
                  >
                    {industry.title}
                    <ArrowUpRight
                      className="size-3.5 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden
                    />
                  </Link>
                </RevealItem>
              ))}
            </RevealGroup>
          </Container>
        </section>
      )}

      {/* FAQs */}
      <section className="bg-paper-tint py-[clamp(5rem,10vw,9rem)]">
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
            <Faq items={solution.faqs} className="mt-12" />
          </Reveal>
        </Container>
      </section>

      {/* Other solutions */}
      <section className="bg-paper py-16 lg:py-20">
        <Container size="wide">
          <h2 className="type-eyebrow text-ink-300">Other disciplines</h2>
          <RevealGroup step={0.04} className="mt-8 flex flex-wrap gap-3">
            {others.map((other) => (
              <RevealItem key={other.slug}>
                <Link
                  href={`/solutions/${other.slug}`}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-line px-5 py-3 text-[0.875rem] text-ink-600 transition-colors duration-500 hover:border-line-strong hover:text-ink"
                >
                  <SolutionIcon name={other.icon} className="size-4 text-ink-300" />
                  {other.title}
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      <CtaBand
        lines={[`Planning ${solution.title.toLowerCase()}?`, "Start with a site walk."]}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
