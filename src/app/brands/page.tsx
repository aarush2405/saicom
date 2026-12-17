import type { Metadata } from "next";
import { brands } from "@/content/partners";
import { PageHero } from "@/components/layout/page-hero";
import { LogoGrid } from "@/components/logo-grid";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "CCTV, fire and telecom brands",
  description: `The ${brands.length} brands of security, fire, networking and telecom equipment that Saicom Technologies supplies.`,
  alternates: { canonical: "/brands" },
};

export default function BrandsPage() {
  return (
    <>
      <PageHero
        title="Brands"
        lede="If your building already runs on one of these, tell us. Matching what you have often costs less than replacing it."
      >
        <ButtonLink variant="invert" href="/contact#enquiry">Ask about a brand</ButtonLink>
      </PageHero>
      <Section>
        <LogoGrid items={brands} small />
        <p className="mt-8 max-w-2xl text-[0.9375rem] text-ink-2">
          Names and logos belong to their owners. They are shown to identify equipment we supply and
          service.
        </p>
      </Section>
    </>
  );
}
