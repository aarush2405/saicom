import { brands } from "@/content/partners";
import { Container } from "@/components/ui/container";
import { LogoMarquee } from "@/components/ui/logo-marquee";
import { Reveal } from "@/components/motion/reveal";

/**
 * Marquee 1 of 2 — the manufacturer wall. Runs left, on paper.
 * Its counterpart is <Clients />, which runs right, on ink.
 */
export function Brands() {
  return (
    <section
      className="border-y border-line bg-paper py-20 lg:py-24"
      aria-labelledby="brands-heading"
    >
      <Container size="wide">
        <Reveal className="flex flex-col items-center gap-4 text-center">
          <h2 id="brands-heading" className="type-eyebrow text-ink-300">
            Authorised partner &amp; system integrator
          </h2>
          <p className="max-w-xl text-[0.9375rem] leading-relaxed text-ink-400">
            {brands.length} manufacturer partnerships, held directly — which is why
            warranty, firmware and spares are our problem, not yours.
          </p>
        </Reveal>
      </Container>

      <LogoMarquee items={brands} duration={64} className="mt-14" />
    </section>
  );
}
