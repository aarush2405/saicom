import type { Metadata } from "next";
import { industries } from "@/content/industries";
import { buildingFor } from "@/content/sectors";
import { PageHero } from "@/components/layout/page-hero";
import { BuildingExplorer } from "@/components/plan/building-explorer";
import { LinkList } from "@/components/ui/link-list";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Security systems by type of building",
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
      <Section
        title="Look around a sample building"
        lede="Choose a building. Show every system in it, or only the ones you are asking about."
      >
        <BuildingExplorer
          entries={industries.flatMap(({ slug, title }) => {
            const building = buildingFor(slug);
            return building ? [{ title, building }] : [];
          })}
        />
      </Section>
      <Section tone="mist" title="What each one needs">
        <LinkList
          columns={2}
          items={industries.map((i) => ({ href: `/industries/${i.slug}`, title: i.title, note: i.note }))}
        />
      </Section>
    </>
  );
}
