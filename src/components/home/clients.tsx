import { clients } from "@/content/partners";
import { Container } from "@/components/ui/container";
import { LogoMarquee } from "@/components/ui/logo-marquee";
import { Reveal } from "@/components/motion/reveal";

/**
 * Marquee 2 of 2 — the client wall. Runs right, on ink, so it reads as the
 * mirror of <Brands /> rather than a repeat of it.
 */
export function Clients() {
  return (
    <section
      className="relative overflow-hidden bg-ink py-20 lg:py-24"
      aria-labelledby="clients-heading"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 60% at 50% 0%, rgba(198,161,91,0.14), transparent 68%)",
        }}
      />

      <Container size="wide" className="relative">
        <Reveal className="flex flex-col items-center gap-4 text-center">
          <h2 id="clients-heading" className="type-eyebrow text-gold-bright">
            Trusted by
          </h2>
          <p className="max-w-xl text-[0.9375rem] leading-relaxed text-white/50">
            Government departments, nationalised and co-operative banks, hospitals,
            schools and developers across Maharashtra and beyond.
          </p>
        </Reveal>
      </Container>

      <LogoMarquee items={clients} duration={48} reverse tone="ink" className="relative mt-14" />
    </section>
  );
}
