import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { getService, services } from "@/content/services";
import { site } from "@/content/site";
import { pageDescription } from "@/lib/page-title";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/layout/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Faq } from "@/components/ui/faq";
import { LinkList } from "@/components/ui/link-list";
import { Section } from "@/components/ui/section";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return {
    title: service.searchTitle,
    description: pageDescription(service.summary, `From ${site.name}, Mulund East, Mumbai.`),
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: Params) {
  const service = getService((await params).slug);
  if (!service) notFound();

  return (
    <>
      <PageHero title={service.title} lede={service.lede} trail={[{ label: "Services", href: "/services" }]}>
        <ButtonLink variant="invert" href={`/contact?interest=${service.slug}#enquiry`}>Ask for a quote</ButtonLink>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-5 text-ink-2 lg:col-span-7">
            {service.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="lg:col-span-5">
            <h2 className="text-xl leading-tight">What it covers</h2>
            <ul className="mt-4 divide-y border-y">
              {service.inclusions.map((inclusion) => (
                <li key={inclusion} className="flex gap-3 py-3">
                  <Check className="mt-1 size-4 shrink-0 text-navy" strokeWidth={2} aria-hidden />
                  {inclusion}
                </li>
              ))}
            </ul>
            <h2 className="mt-8 text-xl leading-tight">Who it suits</h2>
            <p className="mt-2 text-ink-2">{service.suitedTo}</p>
          </div>
        </div>
      </Section>

      <Section tone="mist" title="Common questions">
        <Faq items={service.faqs} />
      </Section>

      <Section title="Other services">
        <LinkList
          columns={2}
          items={services
            .filter((s) => s !== service)
            .map((s) => ({ href: `/services/${s.slug}`, title: s.title, note: s.summary }))}
        />
      </Section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.summary,
          provider: { "@id": `${site.url}/#business` },
          areaServed: { "@type": "City", name: "Mumbai" },
          url: `${site.url}/services/${service.slug}`,
        }}
      />
    </>
  );
}
