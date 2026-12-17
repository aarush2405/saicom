import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import { about } from "@/content/about";
import { featuredProducts, productCount, productGroups } from "@/content/catalogue";
import { steps } from "@/content/company";
import { industries } from "@/content/industries";
import { brands, clients } from "@/content/partners";
import { buildingFor } from "@/content/sectors";
import { services } from "@/content/services";
import { contact, site } from "@/content/site";
import { solutions } from "@/content/solutions";
import { HeroStage } from "@/components/home/hero-stage";
import { JsonLd } from "@/components/json-ld";
import { Survey } from "@/components/home/survey";
import { BuildingExplorer } from "@/components/plan/building-explorer";
import { RecordingCalculator } from "@/components/plan/recording-calculator";
import { LogoGrid } from "@/components/logo-grid";
import { ProductGrid } from "@/components/products/product-card";
import { PlanSymbol } from "@/components/solutions/solution-icon";
import { ButtonLink } from "@/components/ui/button";
import { LinkList } from "@/components/ui/link-list";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  description:
    "Saicom Technologies supplies, installs and maintains CCTV, fire alarms, access control, gates and EPABX systems from its office in Mulund East, Mumbai.",
  title: { absolute: "CCTV, fire alarm and access control in Mumbai | Saicom" },
  alternates: { canonical: "/" },
};

/** Gives search engines the site's name, which they show above the result. */
const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  alternateName: site.shortName,
  url: `${site.url}/`,
};

export default function HomePage() {
  return (
    <>
      <HeroStage
        titles={solutions.map(({ title }) => title)}
        headline="Cameras, alarms, doors and phones for your building, from one company"
        lede="Saicom Technologies supplies, installs and maintains security, fire and telecom systems. Our office is in Mulund East, Mumbai."
      >
        <div className="mt-5 flex flex-col gap-3 sm:flex-row md:mt-8">
          <ButtonLink href="/contact?intent=survey#enquiry" variant="invert">
            Request a survey
          </ButtonLink>
          <ButtonLink href={contact.phoneHref} variant="outline-invert" className="tabular-nums max-md:hidden">
            <Phone className="size-5" strokeWidth={1.5} aria-hidden />
            {contact.phone}
          </ButtonLink>
        </div>
      </HeroStage>

      <Section title="Eight systems we work with" lede="Numbered as they are on the model above.">
        <LinkList
          columns={2}
          phone="tiles"
          items={solutions.map((solution, index) => ({
            href: `/solutions/${solution.slug}`,
            title: solution.title,
            note: solution.summary,
            lead: <PlanSymbol number={index + 1} icon={solution.icon} />,
          }))}
        />
      </Section>

      <Section
        tone="mist"
        title="A survey ends with a list you can check"
        lede="What goes where, and how many. Choose a line on the sheet to see it on the plan."
      >
        <Survey titles={solutions.map(({ title }) => title)} />
        <div className="steps relative mt-6 md:mt-14">
          <span className="steps-cable absolute bg-gold max-md:hidden max-lg:bottom-4 max-lg:left-[0.9375rem] max-lg:top-4 max-lg:w-0.5 lg:left-4 lg:right-[20%] lg:top-[0.9375rem] lg:h-0.5" aria-hidden />
          <ol tabIndex={-1} className="swipe relative grid gap-8 [--swipe:76%] lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4 max-md:rounded-card max-md:border max-md:bg-paper max-md:p-4 lg:block">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-navy font-mono text-sm text-white">
                  {index + 1}
                </span>
                <div className="lg:mt-4">
                  <h3 className="font-medium">{step.title}</h3>
                  <p className="mt-0.5 text-[0.9375rem] text-ink-2">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section
        title="What changes with the type of building"
        lede="Choose a building. Show every system in it, or only the ones you are asking about."
      >
        <BuildingExplorer
          entries={industries.flatMap(({ slug, title }) => {
            const building = buildingFor(slug);
            return building ? [{ title, building }] : [];
          })}
        />
      </Section>

      <Section
        tone="mist"
        title="How long do you need to keep the recording?"
        lede="Move the sliders to see what the cameras would fill."
      >
        <RecordingCalculator />
      </Section>

      <Section
        title="New systems, and the ones you already have"
        lede="We take on new installations, call-basis visits and annual maintenance contracts, and offer buy-back, exchange and rental schemes for all brands."
      >
        <LinkList
          columns={2}
          phone="lines"
          items={[
            ...services.map((service) => ({
              href: `/services/${service.slug}`,
              title: service.title,
              note: service.summary,
            })),
            { href: "/support", title: "Support", note: "Something has stopped working? Start here." },
          ]}
        />
      </Section>

      <Section
        tone="mist"
        title={`${productCount} products in the catalogue`}
        lede={`Across ${productGroups.length} groups, from a single dome camera to baggage scanners.`}
        action={
          <ButtonLink href="/products" variant="outline">
            Search the catalogue
          </ButtonLink>
        }
      >
        <ProductGrid products={featuredProducts} swipe />
      </Section>

      <Section
        title="Organisations we have worked for"
        action={
          <Link href="/projects" className="link inline-flex min-h-11 items-center">
            More about our clients
          </Link>
        }
      >
        <LogoGrid items={clients} swipe />
        <h3 className="mb-4 mt-8 text-xl md:mt-14 leading-tight">Brands we supply</h3>
        <LogoGrid items={brands} small swipe />
      </Section>

      <Section tone="mist">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="text-section leading-tight tracking-[-0.015em]">{site.motto[0]}</h2>
            <p className="mt-3 text-ink-2">{site.motto[1]}.</p>
            <ButtonLink href="/about" variant="outline" className="mt-6">
              About Saicom
            </ButtonLink>
          </div>
          <dl className="grid gap-x-10 max-md:hidden gap-y-8 sm:grid-cols-2 lg:col-span-7">
            {about.whySaicom.slice(0, 4).map((reason) => (
              <div key={reason.heading}>
                <dt className="font-medium">{reason.heading}</dt>
                <dd className="mt-1 text-[0.9375rem] text-ink-2">{reason.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
      <JsonLd data={website} />
    </>
  );
}
