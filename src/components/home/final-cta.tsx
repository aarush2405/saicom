import { ArrowRight, ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { contact } from "@/content/site";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { TextReveal } from "@/components/motion/text-reveal";
import { Reveal } from "@/components/motion/reveal";

/**
 * Closing statement. Deliberately the quietest section on the page —
 * one sentence at display size, three ways to act, nothing else competing.
 */
export function FinalCta() {
  return (
    <section
      className="relative overflow-hidden bg-ink py-[clamp(7rem,14vw,13rem)] text-white"
      aria-labelledby="cta-heading"
    >
      <div
        aria-hidden
        className="grain pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(65% 55% at 50% 110%, rgba(198,161,91,0.28), transparent 62%)",
        }}
      />

      <Container size="narrow" className="relative text-center">
        <Reveal>
          <p className="type-eyebrow text-gold-bright">Let&rsquo;s begin</p>
        </Reveal>

        <TextReveal
          as="h2"
          lines={["Tell us what the", "building needs to protect."]}
          delay={0.08}
          className="type-display mx-auto mt-8 max-w-4xl text-[length:var(--text-display-lg)] text-white"
        />

        <Reveal delay={0.2}>
          <p className="type-lede mx-auto mt-8 max-w-xl text-white/55">
            A site walk and a written specification, at no cost. You will know what
            you need and what it costs before anyone asks you for an order.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href="/contact" variant="gold" size="lg">
              Book Consultation
              <ArrowRight
                className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1"
                aria-hidden
              />
            </ButtonLink>
            <ButtonLink href="/contact?intent=quote" variant="outline-invert" size="lg">
              Request Quote
              <ArrowUpRight
                className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 border-t border-line-invert pt-10">
            <a
              href={contact.phoneHref}
              className="inline-flex items-center gap-2.5 text-[0.875rem] text-white/60 transition-colors hover:text-white"
            >
              <Phone className="size-4 text-gold" aria-hidden />
              {contact.phone}
            </a>
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2.5 text-[0.875rem] text-white/60 transition-colors hover:text-white"
            >
              <MessageCircle className="size-4 text-gold" aria-hidden />
              WhatsApp
            </a>
            <a
              href={contact.emailHref}
              className="inline-flex items-center gap-2.5 text-[0.875rem] text-white/60 transition-colors hover:text-white"
            >
              {contact.email}
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
