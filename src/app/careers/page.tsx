import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";
import { contact, site } from "@/content/site";
import { process } from "@/content/company";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { TextReveal } from "@/components/motion/text-reveal";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Saicom Technologies employs its own engineers, technicians and customer care staff in Mumbai. Send your CV for installation, service, sales engineering and support roles.",
  alternates: { canonical: "/careers" },
};

/**
 * Careers page.
 *
 * No live vacancy list has been supplied, so this does not fabricate one. It
 * describes the roles the company genuinely staffs — its About copy states the
 * organisation is "backed by a Team of competent well trained Engineers,
 * Technicians & Customer Care Support personnel" — and routes applicants to email.
 *
 * TODO(client): supply live vacancies and this becomes the listing page from
 * PRD §15, with resume upload once a storage endpoint exists.
 */

const DISCIPLINES = [
  {
    title: "Installation technicians",
    body: "Cabling, mounting, termination and commissioning across surveillance, fire, access control and telecom. Site work across Mumbai and beyond.",
  },
  {
    title: "Service engineers",
    body: "Preventive maintenance and breakdown attendance on AMC and call-basis sites. Diagnosis on the phone as much as on site.",
  },
  {
    title: "Sales engineers",
    body: "Surveying premises and specifying to requirement and budget. The job is to advise the customer toward the right product, not the dearest one.",
  },
  {
    title: "Customer care support",
    body: "First contact for reported faults, scheduling attendance, and keeping clients informed through to resolution.",
  },
];

const WHAT_WE_LOOK_FOR = [
  "Willingness to be trained on manufacturer equipment and keep current with it",
  "Care about the parts nobody sees — cable dressing, terminations, labelling",
  "Ability to explain a technical problem to a client in plain language",
  "Honesty about what you do not know, early rather than late",
  "A clean approach to work on occupied client premises",
];

export default function CareersPage() {
  const applyHref = `mailto:${contact.email}?subject=${encodeURIComponent("Application — Careers")}&body=${encodeURIComponent(
    "Name:\nRole of interest:\nYears of experience:\nCurrent location:\n\nPlease attach your CV to this email.",
  )}`;

  return (
    <>
      <PageHero
        eyebrow="Careers"
        lines={["Our engineers are", "on our own payroll."]}
        lede="Saicom does not subcontract its service work. The engineers, technicians and support staff who install a system are the same people who maintain it."
        breadcrumb={{ trail: [{ label: "Home", href: "/" }], current: "Careers" }}
        meta={[
          { term: "Based in", detail: "Mumbai" },
          { term: "Established", detail: String(site.foundedYear) },
        ]}
      />

      {/* Current openings */}
      <section className="bg-paper py-[clamp(5rem,10vw,9rem)]">
        <Container size="default">
          <Reveal>
            <div className="rounded-[var(--radius-card)] border border-line bg-paper-tint p-8 lg:p-12">
              <span className="type-eyebrow text-gold-deep">Current openings</span>
              <h2 className="mt-6 font-display text-[length:var(--text-display-sm)] font-light leading-tight text-ink">
                No vacancies listed at present.
              </h2>
              <p className="mt-5 max-w-2xl text-[0.9375rem] leading-[1.8] text-ink-600">
                We take on trained technicians and engineers as the workload requires,
                which is not always in step with a published list. If your experience is
                in any of the disciplines below, send your CV and we will keep it on file
                and come back to you when something opens.
              </p>
              <a
                href={applyHref}
                className="group mt-8 inline-flex h-14 items-center gap-2.5 rounded-full bg-ink px-9 text-[0.9375rem] font-medium text-white transition-all duration-500 ease-[var(--ease-out-expo)] hover:bg-ink-700 hover:shadow-[var(--shadow-lifted)]"
              >
                <Mail className="size-4" aria-hidden />
                Send your CV
                <ArrowUpRight
                  className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </a>
              <p className="mt-4 text-[0.8125rem] text-ink-400">
                Applications to {contact.email}
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Disciplines */}
      <section className="bg-paper-tint py-[clamp(5rem,10vw,9rem)]">
        <Container size="wide">
          <Reveal className="flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-gold" />
            <span className="type-eyebrow text-gold-deep">Where people work here</span>
          </Reveal>

          <RevealGroup
            step={0.06}
            className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2"
          >
            {DISCIPLINES.map((discipline) => (
              <RevealItem key={discipline.title} className="bg-paper p-8 lg:p-10">
                <h3 className="font-display text-[1.5rem] font-light leading-tight text-ink">
                  {discipline.title}
                </h3>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-400">
                  {discipline.body}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {/* What we look for */}
      <section className="bg-paper py-[clamp(5rem,10vw,9rem)]">
        <Container size="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal className="flex items-center gap-3">
                <span aria-hidden className="h-px w-8 bg-gold" />
                <span className="type-eyebrow text-gold-deep">What we look for</span>
              </Reveal>
              <TextReveal
                as="h2"
                lines={["Trained, or", "willing to be."]}
                delay={0.06}
                className="type-display mt-6 text-[length:var(--text-display-sm)] text-ink"
              />
              <Reveal delay={0.16}>
                <p className="mt-6 max-w-md text-[0.9375rem] leading-relaxed text-ink-400">
                  Our engineers stay in constant touch with new technology and implement
                  changes as they become necessary. That only works with people who want
                  to keep learning.
                </p>
              </Reveal>
            </div>

            <RevealGroup step={0.05} className="lg:col-span-7">
              {WHAT_WE_LOOK_FOR.map((item, index) => (
                <RevealItem
                  key={item}
                  className="flex items-start gap-5 border-b border-line py-5 first:border-t"
                >
                  <span className="type-eyebrow shrink-0 pt-1 text-ink-300">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[0.9375rem] leading-relaxed text-ink-600">
                    {item}
                  </span>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </Container>
      </section>

      {/* Hiring process */}
      <section className="bg-paper-tint py-[clamp(5rem,10vw,9rem)]">
        <Container size="wide">
          <Reveal className="flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-gold" />
            <span className="type-eyebrow text-gold-deep">How hiring works</span>
          </Reveal>

          <RevealGroup step={0.06} className="mt-12 grid gap-8 md:grid-cols-4">
            {[
              { step: "01", title: "CV", body: "Send it by email with the discipline you are applying for." },
              { step: "02", title: "Conversation", body: "A call about your experience and what you have actually installed." },
              { step: "03", title: "Practical", body: "For technical roles, a discussion of real faults and how you would approach them." },
              { step: "04", title: "Offer", body: "Terms, start date, and the training plan for the equipment you will work on." },
            ].map((stage) => (
              <RevealItem key={stage.step} className="border-t border-line pt-6">
                <p className="type-eyebrow text-ink-300">{stage.step}</p>
                <h3 className="mt-3 font-display text-[1.625rem] font-light leading-none text-ink">
                  {stage.title}
                </h3>
                <p className="mt-4 text-[0.875rem] leading-relaxed text-ink-400">
                  {stage.body}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.2}>
            <p className="mt-12 max-w-2xl text-[0.8125rem] leading-relaxed text-ink-400">
              Saicom Technologies is an equal opportunity employer. We consider every
              application on experience and aptitude alone. Once hired you will work
              across the same {process.length}-stage delivery process our clients see.
            </p>
          </Reveal>
        </Container>
      </section>

      <CtaBand
        lines={["Think you would", "fit here?"]}
        lede="Send your CV with the discipline you are applying for. We read everything that arrives."
        primary={{ label: "Email your CV", href: contact.emailHref }}
        secondary={{ label: "About Saicom", href: "/about" }}
        showContactRow={false}
      />
    </>
  );
}
