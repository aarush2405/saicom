import { ArrowRight, ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { contact } from "@/content/site";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { TextReveal } from "@/components/motion/text-reveal";
import { Reveal } from "@/components/motion/reveal";

type CtaBandProps = {
  lines?: React.ReactNode[];
  lede?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  /** Show the phone / WhatsApp / email row beneath the buttons. */
  showContactRow?: boolean;
};

/** Closing call to action. Used at the foot of every interior page. */
export function CtaBand({
  lines = ["Tell us what the", "building needs to protect."],
  lede = "A site walk and a written specification, at no cost. You will know what you need and what it costs before anyone asks you for an order.",
  primary = { label: "Book Consultation", href: "/contact" },
  secondary = { label: "Request Quote", href: "/contact?intent=quote" },
  showContactRow = true,
}: CtaBandProps) {
  return (
    <section className="relative overflow-hidden bg-ink py-[clamp(6rem,12vw,11rem)] text-white">
      <div
        aria-hidden
        className="grain pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(65% 55% at 50% 110%, rgba(198,161,91,0.26), transparent 62%)",
        }}
      />

      <Container size="narrow" className="relative text-center">
        <TextReveal
          as="h2"
          lines={lines}
          className="type-display mx-auto max-w-4xl text-[length:var(--text-display-md)] text-white"
        />

        <Reveal delay={0.2}>
          <p className="type-lede mx-auto mt-8 max-w-xl text-white/55">{lede}</p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-11 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href={primary.href} variant="gold" size="lg">
              {primary.label}
              <ArrowRight
                className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1"
                aria-hidden
              />
            </ButtonLink>
            <ButtonLink href={secondary.href} variant="outline-invert" size="lg">
              {secondary.label}
              <ArrowUpRight
                className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </ButtonLink>
          </div>
        </Reveal>

        {showContactRow && (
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
        )}
      </Container>
    </section>
  );
}
