import type { Metadata } from "next";
import { solutions } from "@/content/solutions";
import { PageHero } from "@/components/layout/page-hero";
import { PlanSymbol } from "@/components/solutions/solution-icon";
import { LinkList } from "@/components/ui/link-list";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Security, fire and telecom systems",
  description:
    "CCTV, fire and safety, access control, gate automation, networking, automation and AV, attendance, and EPABX systems from Saicom Technologies, Mumbai.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        title="Solutions"
        lede="Most buildings need three or four of these at once, and they share cabling, power and a network. Planning them together avoids doing that work twice."
        plan={solutions.map((_, index) => index)}
      />
      <Section>
        <LinkList
          columns={2}
          items={solutions.map((solution, index) => ({
            href: `/solutions/${solution.slug}`,
            title: solution.title,
            note: solution.summary,
            lead: <PlanSymbol number={index + 1} icon={solution.icon} />,
          }))}
        />
      </Section>
    </>
  );
}
