import type { Metadata } from "next";
import Image from "next/image";
import { Quote } from "lucide-react";
import { about } from "@/content/about";
import { story, stats } from "@/content/company";
import { site, contact } from "@/content/site";
import { brands, clients } from "@/content/partners";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { Counter } from "@/components/motion/counter";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { TextReveal } from "@/components/motion/text-reveal";
import { LogoMarquee } from "@/components/ui/logo-marquee";

export const metadata: Metadata = {
  title: "About",
  description:
    "SAICOM Technologies — a sales and service organisation established in telecommunications, now a complete solution provider across electronic security, IP systems, fire and safety, and home and office automation.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={about.eyebrow}
        lines={[...about.title]}
        lede={site.descriptor}
        breadcrumb={{ trail: [{ label: "Home", href: "/" }], current: "About" }}
      >
        <Reveal delay={0.45}>
          <ul className="mt-14 grid gap-4 border-t border-line-invert pt-10 sm:grid-cols-2">
            {about.mottos.map((motto) => (
              <li key={motto} className="flex items-start gap-3">
                <Quote className="mt-1.5 size-4 shrink-0 text-gold" aria-hidden />
                <p className="font-display text-[1.625rem] font-light uppercase leading-tight tracking-wide text-white/90">
                  {motto}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </PageHero>

      {/* Welcome — client's verbatim copy */}
      <section className="bg-paper py-[clamp(5rem,10vw,9rem)]">
        <Container size="wide">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal className="flex items-center gap-3">
                <span aria-hidden className="h-px w-8 bg-gold" />
                <span className="type-eyebrow text-gold-deep">Who we are</span>
              </Reveal>

              {/* Leadership portrait slot — the current site carries one here.
                  TODO(client): supply the proprietor photograph. */}
              <Reveal delay={0.12}>
                <figure className="mt-9 hidden overflow-hidden rounded-[var(--radius-card)] border border-line lg:block">
                  <div
                    aria-hidden
                    className="grain aspect-[4/5] w-full"
                    style={{
                      background:
                        "radial-gradient(85% 70% at 25% 15%, rgba(198,161,91,0.26), transparent 60%), linear-gradient(160deg, #efece6 0%, #d9d4c9 100%)",
                    }}
                  />
                  <figcaption className="flex items-center justify-between gap-4 border-t border-line bg-paper px-6 py-5">
                    <span>
                      <span className="block text-[0.9375rem] font-medium text-ink">
                        {site.proprietor}
                      </span>
                      <span className="block text-[0.8125rem] text-ink-400">
                        Proprietor
                      </span>
                    </span>
                    <span className="type-eyebrow text-ink-300">Photo slot</span>
                  </figcaption>
                </figure>
              </Reveal>
            </div>

            <div className="lg:col-span-8">
              <TextReveal
                as="h2"
                lines={["A complete solution provider,", "not a box mover."]}
                className="type-display text-[length:var(--text-display-sm)] text-ink"
              />

              <div className="mt-9 space-y-6">
                {about.welcome.map((paragraph, index) => (
                  <Reveal key={index} delay={index * 0.08}>
                    <p
                      className={
                        index === 0
                          ? "type-lede text-ink"
                          : "text-[0.9375rem] leading-[1.8] text-ink-600"
                      }
                    >
                      {paragraph}
                    </p>
                  </Reveal>
                ))}
              </div>

              {/* Company record */}
              <RevealGroup
                step={0.05}
                className="mt-14 grid gap-x-10 gap-y-1 sm:grid-cols-2"
              >
                {about.record.map((row) => (
                  <RevealItem
                    key={row.term}
                    className="flex items-baseline justify-between gap-6 border-b border-line py-4"
                  >
                    <span className="type-eyebrow text-ink-300">{row.term}</span>
                    <span className="text-[0.9375rem] text-ink">{row.detail}</span>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>
          </div>
        </Container>
      </section>

      {/* Why Saicom — client's verbatim bullets */}
      <section className="bg-paper-tint py-[clamp(5rem,10vw,9rem)]">
        <Container size="wide">
          <Reveal className="flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-gold" />
            <span className="type-eyebrow text-gold-deep">Why Saicom</span>
          </Reveal>

          <TextReveal
            as="h2"
            lines={["Six reasons clients", "come back."]}
            delay={0.06}
            className="type-display mt-6 text-[length:var(--text-display-sm)] text-ink"
          />

          <RevealGroup
            step={0.05}
            className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line md:grid-cols-2 lg:grid-cols-3"
          >
            {about.whySaicom.map((item, index) => (
              <RevealItem key={item.heading} className="bg-paper p-8 lg:p-10">
                <span className="type-eyebrow text-ink-300">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-display text-[1.5rem] font-light leading-tight text-ink">
                  {item.heading}
                </h3>
                <p className="mt-4 text-[0.875rem] leading-[1.75] text-ink-400">
                  {item.body}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {/* Mission, vision, values */}
      <section className="bg-paper py-[clamp(5rem,10vw,9rem)]">
        <Container size="wide">
          <RevealGroup step={0.07} className="grid gap-10 md:grid-cols-3">
            {story.pillars.map((pillar) => (
              <RevealItem key={pillar.title} className="border-t border-line pt-8">
                <h2 className="font-display text-[2rem] font-light text-ink">
                  {pillar.title}
                </h2>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-400">
                  {pillar.body}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {/* Timeline */}
      <section className="relative overflow-hidden bg-ink py-[clamp(5rem,10vw,9rem)] text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(50% 45% at 85% 10%, rgba(198,161,91,0.16), transparent 68%)",
          }}
        />
        <Container size="wide" className="relative">
          <Reveal className="flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-gold" />
            <span className="type-eyebrow text-gold-bright">Milestones</span>
          </Reveal>

          <ol className="mt-14 grid gap-10 md:grid-cols-3 lg:grid-cols-6">
            {story.timeline.map((entry, index) => (
              <RevealItem key={entry.year} className="border-t border-line-invert pt-6">
                <Reveal delay={index * 0.05}>
                  <p className="font-display text-[2rem] font-light leading-none text-white">
                    {entry.year}
                  </p>
                  <p className="type-eyebrow mt-3 text-gold-bright">{entry.label}</p>
                  <p className="mt-3 text-[0.8125rem] leading-relaxed text-white/50">
                    {entry.body}
                  </p>
                </Reveal>
              </RevealItem>
            ))}
          </ol>
        </Container>
      </section>

      {/* By the numbers */}
      <section className="bg-paper-tint py-[clamp(5rem,10vw,9rem)]">
        <Container size="wide">
          <Reveal className="flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-gold" />
            <span className="type-eyebrow text-gold-deep">By the numbers</span>
          </Reveal>

          <RevealGroup
            step={0.06}
            className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-3"
          >
            {stats.map((stat) => (
              <RevealItem key={stat.label} className="bg-paper px-6 py-12 text-center">
                <p className="type-display nums-tabular text-[clamp(2.5rem,5vw,4rem)] text-ink">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="type-eyebrow mt-4 text-ink-400">{stat.label}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {/* Registrations */}
      <section className="bg-paper py-16 lg:py-20">
        <Container size="wide">
          <div className="flex flex-col items-center gap-8 text-center">
            <Reveal>
              <p className="type-eyebrow text-ink-300">Registered with</p>
            </Reveal>
            <Reveal delay={0.1}>
              <Image
                src="/registrations.png"
                alt="MSME registration and BNI membership held by Saicom Technologies"
                width={460}
                height={203}
                className="h-auto w-56"
              />
            </Reveal>
            <Reveal delay={0.15}>
              <p className="max-w-lg text-[0.875rem] leading-relaxed text-ink-400">
                Saicom Technologies is an MSME-registered proprietorship and a member of
                BNI. Business hours are {contact.hours}.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Partners */}
      <section className="border-t border-line bg-paper-tint py-16 lg:py-20">
        <Container size="wide">
          <Reveal className="text-center">
            <p className="type-eyebrow text-ink-300">
              {brands.length} brand partners · {clients.length} reference clients
            </p>
          </Reveal>
        </Container>
        <LogoMarquee items={brands} duration={64} className="mt-12" />
      </section>

      <CtaBand />
    </>
  );
}
