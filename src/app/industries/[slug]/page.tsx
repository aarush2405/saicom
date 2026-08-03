import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowUpRight, FileText } from "lucide-react";
import { getIndustry, industries } from "@/content/industries";
import { getSolution } from "@/content/solutions";
import { getProductsByCategories } from "@/content/catalogue";
import { site } from "@/content/site";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { ButtonLink } from "@/components/ui/button";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { TextReveal } from "@/components/motion/text-reveal";
import { ProductCard } from "@/components/products/product-card";
import { SolutionIcon } from "@/components/solutions/solution-icon";

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};

  return {
    title: `${industry.title} Security & Infrastructure`,
    description: `${industry.title}: ${industry.note}. Surveillance, access control, fire safety and infrastructure specified, installed and maintained by ${site.name}.`,
    alternates: { canonical: `/industries/${industry.slug}` },
  };
}

export default async function IndustryPage({ params }: Params) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const relatedSolutions = industry.solutionSlugs
    .map(getSolution)
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const relatedProducts = getProductsByCategories(industry.catalogueCategories, 8);
  const others = industries.filter((i) => i.slug !== industry.slug);

  return (
    <>
      <PageHero
        eyebrow="Industry"
        lines={[industry.title]}
        lede={industry.lede}
        breadcrumb={{
          trail: [
            { label: "Home", href: "/" },
            { label: "Industries", href: "/industries" },
          ],
          current: industry.title,
        }}
      />

      {/* Challenges */}
      <section className="bg-paper py-[clamp(5rem,10vw,9rem)]">
        <Container size="wide">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Reveal className="flex items-center gap-3">
                <span aria-hidden className="h-px w-8 bg-gold" />
                <span className="type-eyebrow text-gold-deep">Challenges</span>
              </Reveal>
              <TextReveal
                as="h2"
                lines={["What tends to go wrong", `in ${industry.title.toLowerCase()}.`]}
                delay={0.06}
                className="type-display mt-6 max-w-3xl text-[length:var(--text-display-sm)] text-ink"
              />
            </div>
          </div>

          <RevealGroup
            step={0.06}
            className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2"
          >
            {industry.challenges.map((challenge) => (
              <RevealItem key={challenge.title} className="bg-paper p-8 lg:p-10">
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-gold/12 text-gold-deep">
                  <AlertTriangle className="size-4" strokeWidth={1.8} aria-hidden />
                </span>
                <h3 className="mt-6 font-display text-[1.5rem] font-light leading-tight text-ink">
                  {challenge.title}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-400">
                  {challenge.body}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {/* Recommended solutions */}
      <section className="bg-paper-tint py-[clamp(5rem,10vw,9rem)]">
        <Container size="wide">
          <Reveal className="flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-gold" />
            <span className="type-eyebrow text-gold-deep">Recommended solutions</span>
          </Reveal>

          <RevealGroup step={0.06} className="mt-12 grid gap-4 sm:grid-cols-2">
            {relatedSolutions.map((solution) => (
              <RevealItem key={solution.slug}>
                <Link
                  href={`/solutions/${solution.slug}`}
                  className="group flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-paper p-8 transition-[transform,box-shadow,border-color] duration-700 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-transparent hover:shadow-[var(--shadow-lifted)]"
                >
                  <span className="flex items-start justify-between">
                    <span className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-paper-tint text-ink transition-colors duration-500 group-hover:border-gold/40 group-hover:bg-gold/10 group-hover:text-gold-deep">
                      <SolutionIcon name={solution.icon} className="size-5" />
                    </span>
                    <ArrowUpRight
                      className="size-4 text-ink-300 opacity-0 transition-all duration-500 group-hover:text-gold-deep group-hover:opacity-100"
                      aria-hidden
                    />
                  </span>
                  <h3 className="mt-7 font-display text-[1.625rem] font-light leading-tight text-ink">
                    {solution.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[0.875rem] leading-relaxed text-ink-400">
                    {solution.summary}
                  </p>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {/* Recommended products */}
      {relatedProducts.length > 0 && (
        <section className="bg-paper py-[clamp(5rem,10vw,9rem)]">
          <Container size="wide">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Reveal className="flex items-center gap-3">
                  <span aria-hidden className="h-px w-8 bg-gold" />
                  <span className="type-eyebrow text-gold-deep">Recommended products</span>
                </Reveal>
                <TextReveal
                  as="h2"
                  lines={["Typical equipment", "for this sector."]}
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

      {/* References — honest about what we can and cannot publish */}
      <section className="bg-paper-tint py-[clamp(4rem,8vw,7rem)]">
        <Container size="default">
          <Reveal>
            <div className="flex flex-col gap-6 rounded-[var(--radius-card)] border border-line bg-paper p-8 sm:flex-row sm:items-center lg:p-10">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-gold/12 text-gold-deep">
                <FileText className="size-5" strokeWidth={1.5} aria-hidden />
              </span>
              <div className="flex-1">
                <h2 className="font-display text-[1.5rem] font-light text-ink">
                  {industry.title} references
                </h2>
                <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-400">
                  Saicom works with client organisations across this sector. Security
                  installations are commercially sensitive, so site details are shared on
                  request under an appropriate understanding rather than published here.
                </p>
              </div>
              <ButtonLink href="/contact?intent=references" variant="outline" className="shrink-0">
                Request references
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Other industries */}
      <section className="bg-paper py-16 lg:py-20">
        <Container size="wide">
          <h2 className="type-eyebrow text-ink-300">Other sectors</h2>
          <RevealGroup step={0.04} className="mt-8 flex flex-wrap gap-3">
            {others.map((other) => (
              <RevealItem key={other.slug}>
                <Link
                  href={`/industries/${other.slug}`}
                  className="inline-flex items-center rounded-full border border-line px-5 py-3 text-[0.875rem] text-ink-600 transition-colors duration-500 hover:border-line-strong hover:text-ink"
                >
                  {other.title}
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      <CtaBand lines={[`${industry.title} site to secure?`, "Start with a survey."]} />
    </>
  );
}
