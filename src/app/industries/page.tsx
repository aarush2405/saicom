import type { Metadata } from "next";
import { industries } from "@/content/industries";
import { PageHero } from "@/components/layout/page-hero";
import { LinkList } from "@/components/ui/link-list";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "What security, fire and telecom systems need to do in schools, factories, offices, housing societies, shops, hotels, public buildings, healthcare and data centres.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        title="Industries"
        lede="A school, a factory and a housing society can buy the same camera and need quite different things from it. Pick the one closest to yours."
      />
      <Section>
        <LinkList
          columns={2}
          items={industries.map((i) => ({ href: `/industries/${i.slug}`, title: i.title, note: i.note }))}
        />
      </Section>
    </>
  );
}
