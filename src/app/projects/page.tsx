import type { Metadata } from "next";
import { clients } from "@/content/partners";
import { PageHero } from "@/components/layout/page-hero";
import { LogoGrid } from "@/components/logo-grid";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Clients",
  description: "Public bodies, banks, schools and developers that Saicom Technologies has worked for.",
  alternates: { canonical: "/projects" },
};

/**
 * TODO(client): confirm permission to show each logo, and the names "IOT" and
 * "ACH CF". Case studies belong here once there are photographs and approvals.
 */
export default function ClientsPage() {
  return (
    <>
      <PageHero
        title="Clients"
        lede="Public bodies, banks, schools, developers and others we have worked for."
      />
      <Section>
        <LogoGrid items={clients} />
      </Section>
      <Section tone="mist" title="Why there are no site photographs here">
        <div className="max-w-2xl space-y-4 text-ink-2">
          <p>
            Pictures of a real installation show where the cameras are and where they are not. We would
            rather not publish that about a client&rsquo;s building.
          </p>
          <p>If you want to know whether we have handled a site like yours, ask us.</p>
        </div>
        <ButtonLink href="/contact?intent=references#enquiry" className="mt-6">
          Ask about similar work
        </ButtonLink>
      </Section>
    </>
  );
}
