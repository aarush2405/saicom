import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageDescription } from "@/lib/page-title";
import { getProductsByCategories } from "@/content/catalogue";
import { getIndustry, industries } from "@/content/industries";
import { buildingFor } from "@/content/sectors";
import { getSolution, solutions } from "@/content/solutions";
import { BuildingExplorer } from "@/components/plan/building-explorer";
import { PageHero } from "@/components/layout/page-hero";
import { ProductGrid } from "@/components/products/product-card";
import { PlanSymbol } from "@/components/solutions/solution-icon";
import { ButtonLink } from "@/components/ui/button";
import { LinkList } from "@/components/ui/link-list";
import { Section } from "@/components/ui/section";

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map(({ slug }) => ({ slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const industry = getIndustry((await params).slug);
  if (!industry) return {};
  return {
    title: industry.searchTitle,
    description: pageDescription(industry.lede, "Installed and maintained by Saicom Technologies, Mumbai."),
    alternates: { canonical: `/industries/${industry.slug}` },
  };
}

export default async function IndustryPage({ params }: Params) {
  const industry = getIndustry((await params).slug);
  if (!industry) notFound();

  const systems = industry.solutionSlugs.flatMap((slug) => getSolution(slug) ?? []);
  const building = buildingFor(industry.slug);
  const related = getProductsByCategories(industry.catalogueCategories, 8);

  return (
    <>
      <PageHero
        title={industry.title}
        lede={industry.lede}
        trail={[{ label: "Industries", href: "/industries" }]}
      >
        <ButtonLink variant="invert" href={`/contact?building=${industry.slug}#enquiry`}>Request a survey</ButtonLink>
      </PageHero>

      {building && (
        <Section title="Look around a sample building" lede="Show every system, or only the ones you are asking about." className="pb-0 lg:pb-0">
          <BuildingExplorer entries={[{ title: industry.title, building }]} />
        </Section>
      )}

      <Section title="What usually needs solving">
        <dl className="grid gap-x-16 gap-y-8 sm:grid-cols-2">
          {industry.challenges.map((challenge) => (
            <div key={challenge.title}>
              <dt className="font-medium">{challenge.title}</dt>
              <dd className="mt-1 text-ink-2">{challenge.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="mist" title="Systems that help">
        <LinkList
          columns={2}
          items={systems.map((s) => ({
            href: `/solutions/${s.slug}`,
            title: s.title,
            note: s.summary,
            lead: <PlanSymbol number={solutions.indexOf(s) + 1} icon={s.icon} />,
          }))}
        />
      </Section>

      {related.length > 0 && (
        <Section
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

      <Section tone="mist" title="Other industries">
        <LinkList
          columns={3}
          items={industries
            .filter((i) => i !== industry)
            .map((i) => ({ href: `/industries/${i.slug}`, title: i.title }))}
        />
      </Section>
    </>
  );
}
