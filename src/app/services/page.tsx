import type { Metadata } from "next";
import { services } from "@/content/services";
import { PageHero } from "@/components/layout/page-hero";
import { ServiceIcon } from "@/components/services/service-icon";
import { LinkList } from "@/components/ui/link-list";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Installation, AMC and rentals, Mumbai",
  description:
    "New installations, call-basis visits and annual maintenance contracts, plus buy-back, exchange and rental schemes for all brands.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const rows = [
    ...services.map((s) => ({ href: `/services/${s.slug}`, title: s.title, note: s.summary, icon: s.icon })),
    {
      href: "/support",
      title: "Support",
      note: "Report a fault, and what to have ready when you do.",
      icon: "LifeBuoy",
    },
  ];
  return (
    <>
      <PageHero
        title="Services"
        lede="We take on new installations, call-basis visits and annual maintenance contracts, and offer buy-back, exchange and rental schemes for all brands."
      />
      <Section>
        <LinkList
          columns={2}
          items={rows.map(({ icon, ...row }) => ({
            ...row,
            lead: <ServiceIcon name={icon} className="size-6 shrink-0 text-navy" />,
          }))}
        />
        <p className="mt-8 max-w-2xl text-ink-2">
          Prices depend on the equipment and the site, so we quote for each job. Send a list of what you
          have, or ask us to survey it.
        </p>
      </Section>
    </>
  );
}
