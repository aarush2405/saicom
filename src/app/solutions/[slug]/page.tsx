import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductsByCategories } from "@/content/catalogue";
import { industries } from "@/content/industries";
import { site } from "@/content/site";
import { getSolution, solutions } from "@/content/solutions";
import { pageDescription } from "@/lib/page-title";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/layout/page-hero";
import { ProductGrid } from "@/components/products/product-card";
import { RecordingCalculator } from "@/components/plan/recording-calculator";
import { SystemTrial } from "@/components/plan/system-trial";
import { PlanSymbol } from "@/components/solutions/solution-icon";
import { ButtonLink } from "@/components/ui/button";
import { Faq } from "@/components/ui/faq";
import { LinkList } from "@/components/ui/link-list";
import { Section } from "@/components/ui/section";

export const dynamicParams = false;

export function generateStaticParams() {
  return solutions.map(({ slug }) => ({ slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const solution = getSolution((await params).slug);
  if (!solution) return {};
  return {
    title: solution.searchTitle,
    description: pageDescription(solution.summary, `Supplied, installed and maintained by ${site.name}, Mumbai.`),
    alternates: { canonical: `/solutions/${solution.slug}` },
  };
}

export default async function SolutionPage({ params }: Params) {
  const solution = getSolution((await params).slug);
  if (!solution) notFound();

  const number = solutions.indexOf(solution) + 1;
  const related = getProductsByCategories(solution.catalogueCategories, 8);
  const sectors = industries.filter((i) => i.solutionSlugs.includes(solution.slug));
  const others = solutions.filter((s) => s !== solution);

  return (
    <>
      <PageHero
        title={solution.title}
        lede={solution.lede}
        trail={[{ label: "Solutions", href: "/solutions" }]}
        lead={<PlanSymbol number={number} icon={solution.icon} tone="gold" />}
        aside={<SystemTrial index={number - 1} title={solution.title} />}
      >
        <ButtonLink variant="invert" href={`/contact?interest=${solution.slug}#enquiry`}>Ask about this</ButtonLink>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-5 text-ink-2 lg:col-span-7">
            {solution.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <ul className="divide-y border-y text-ink">
              {solution.capabilities.map((capability) => (
                <li key={capability} className="py-3">
                  {capability}
                </li>
              ))}
            </ul>
          </div>
          <dl className="space-y-6 lg:col-span-5">
            {solution.benefits.map((benefit) => (
              <div key={benefit.title}>
                <dt className="font-medium">{benefit.title}</dt>
                <dd className="mt-1 text-[0.9375rem] text-ink-2">{benefit.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {solution.slug === "cctv" && (
        <Section title="How much storage will the recording need?">
          <RecordingCalculator />
        </Section>
      )}

      {related.length > 0 && (
        <Section
          tone="mist"
          title="From the catalogue"
          action={
            <ButtonLink href="/products" variant="outline">
              Search all products
            </ButtonLink>
          }
        >
          <ProductGrid products={related} />
        </Section>
      )}

      <Section title="Common questions">
        <Faq items={solution.faqs} />
      </Section>

      {sectors.length > 0 && (
        <Section tone="mist" title="Where it is often needed">
          <LinkList
            columns={3}
            items={sectors.map((s) => ({ href: `/industries/${s.slug}`, title: s.title, note: s.note }))}
          />
        </Section>
      )}

      <Section title="Other systems">
        <LinkList
          columns={3}
          items={others.map((o) => ({
            href: `/solutions/${o.slug}`,
            title: o.title,
            lead: <PlanSymbol number={solutions.indexOf(o) + 1} icon={o.icon} />,
          }))}
        />
      </Section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: solution.title,
          description: solution.summary,
          provider: { "@id": `${site.url}/#business` },
          areaServed: { "@type": "City", name: "Mumbai" },
          url: `${site.url}/solutions/${solution.slug}`,
        }}
      />
    </>
  );
}
