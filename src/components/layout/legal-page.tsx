import { contact } from "@/content/site";
import type { LegalSection } from "@/content/legal";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/motion/reveal";

/** Shared layout for the privacy policy and terms of use. */
export function LegalPage({
  eyebrow,
  lines,
  lede,
  current,
  updated,
  sections,
}: {
  eyebrow: string;
  lines: React.ReactNode[];
  lede: string;
  current: string;
  updated: string;
  sections: LegalSection[];
}) {
  const formatted = new Date(updated).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        lines={lines}
        lede={lede}
        breadcrumb={{ trail: [{ label: "Home", href: "/" }], current }}
      />

      <section className="bg-paper py-[clamp(4rem,8vw,7rem)]">
        <Container size="narrow">
          <Reveal>
            <p className="type-eyebrow text-ink-300">
              Last updated <time dateTime={updated}>{formatted}</time>
            </p>
          </Reveal>

          {/* Jump list — these documents are long and mostly skimmed. */}
          <Reveal delay={0.08}>
            <nav aria-label="On this page" className="mt-8 border-y border-line py-6">
              <ol className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
                {sections.map((section, index) => (
                  <li key={section.heading}>
                    <a
                      href={`#${slugify(section.heading)}`}
                      className="group flex gap-3 text-[0.875rem] text-ink-400 transition-colors hover:text-ink"
                    >
                      <span className="nums-tabular text-ink-300">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </Reveal>

          <div className="mt-14 space-y-14">
            {sections.map((section, index) => (
              <Reveal key={section.heading} delay={index * 0.02}>
                <section id={slugify(section.heading)} className="scroll-mt-28">
                  <h2 className="font-display text-[1.875rem] font-light leading-tight text-ink">
                    {section.heading}
                  </h2>
                  <div className="mt-5 space-y-4">
                    {section.body.map((paragraph, i) => (
                      <p key={i} className="text-[0.9375rem] leading-[1.85] text-ink-600">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-16 rounded-[var(--radius-card)] border border-line bg-paper-tint p-8">
              <p className="text-[0.9375rem] leading-relaxed text-ink-600">
                Questions about this page? Write to{" "}
                <a
                  href={contact.emailHref}
                  className="text-ink underline underline-offset-4"
                >
                  {contact.email}
                </a>{" "}
                or call{" "}
                <a
                  href={contact.phoneHref}
                  className="text-ink underline underline-offset-4"
                >
                  {contact.phone}
                </a>
                .
              </p>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
