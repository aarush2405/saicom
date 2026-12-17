import type { LegalSection } from "@/content/legal";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/section";

const slugify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** Shared layout for the privacy policy and terms of use. */
export function LegalPage({
  title,
  lede,
  updated,
  sections,
}: {
  title: string;
  lede: string;
  updated: string;
  sections: LegalSection[];
}) {
  const formatted = new Date(updated).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  return (
    <>
      <PageHero title={title} lede={lede}>
        <p className="text-white/75">
          Last updated <time dateTime={updated}>{formatted}</time>
        </p>
      </PageHero>
      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <nav aria-label="On this page" className="lg:col-span-4">
            <ol className="lg:sticky lg:top-24">
              {sections.map((section) => (
                <li key={section.heading}>
                  <a
                    href={`#${slugify(section.heading)}`}
                    className="flex min-h-11 items-center text-ink-2 underline-offset-4 hover:text-navy hover:underline"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="max-w-2xl space-y-10 lg:col-span-8">
            {sections.map((section) => (
              <section key={section.heading} id={slugify(section.heading)}>
                <h2 className="text-xl leading-tight">{section.heading}</h2>
                <div className="mt-3 space-y-4 text-ink-2">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
