import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { contact } from "@/content/site";
import { PageHero } from "@/components/layout/page-hero";
import { buttonStyles } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Send your CV to Saicom Technologies, Mumbai, for installation, service, sales and customer care work.",
  alternates: { canonical: "/careers" },
};

/** TODO(client): list real vacancies here when there are some. */
const ROLES = [
  { title: "Installation technicians", body: "Cabling, mounting, termination and commissioning on site." },
  { title: "Service engineers", body: "Preventive maintenance and fault finding, by phone and in person." },
  { title: "Sales engineers", body: "Surveying buildings and helping customers choose what suits them." },
  { title: "Customer care", body: "Taking fault reports, scheduling visits and keeping customers informed." },
];

const APPLY = `mailto:${contact.email}?subject=${encodeURIComponent("Job application")}&body=${encodeURIComponent(
  "Name:\nRole:\nYears of experience:\nLocation:\n\nPlease attach your CV to this email.",
)}`;

export default function CareersPage() {
  return (
    <>
      <PageHero
        title="Careers"
        lede="There are no vacancies listed at the moment. If you work in one of the roles below, you are welcome to send your CV."
      >
        <a href={APPLY} className={buttonStyles({ variant: "invert" })}>
          <Mail className="size-5" strokeWidth={1.5} aria-hidden />
          Email your CV
        </a>
        <p className="mt-4 text-white/80">Applications go to {contact.email}</p>
      </PageHero>
      <Section title="The kinds of work we do">
        <dl className="grid gap-x-16 gap-y-8 sm:grid-cols-2">
          {ROLES.map((role) => (
            <div key={role.title}>
              <dt className="font-medium">{role.title}</dt>
              <dd className="mt-1 text-ink-2">{role.body}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
