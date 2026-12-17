import type { Metadata } from "next";
import { about } from "@/content/about";
import { site } from "@/content/site";
import { CrestExplorer } from "@/components/about/crest-explorer";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "About us, Mulund East, Mumbai",
  description:
    "Saicom Technologies began in telecommunications and now works across electronic security, IP systems, fire and safety, and home and office automation in Mumbai.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Saicom"
        lede={site.descriptor}
        aside={
          <CrestExplorer />
        }
      />

      {/* The client's own words, reproduced verbatim */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-5 text-ink-2 lg:col-span-7">
            {about.welcome.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <dl className="divide-y self-start border-y lg:col-span-5">
            {about.record.map((row) => (
              <div key={row.term} className="flex justify-between gap-6 py-3">
                <dt className="text-ink-2">{row.term}</dt>
                <dd className="text-right font-medium">{row.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section tone="mist" title={about.mottos[0]} lede={`${about.mottos[1]}.`}>
        <dl className="grid gap-x-16 gap-y-8 sm:grid-cols-2">
          {about.whySaicom.map((reason) => (
            <div key={reason.heading}>
              <dt className="font-medium">{reason.heading}</dt>
              <dd className="mt-1 text-ink-2">{reason.body}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
