import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navigation } from "@/content/site";
import { productCount } from "@/content/catalogue";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { TextReveal } from "@/components/motion/text-reveal";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

/**
 * Branded 404. Every route in the site's own navigation resolves, so anyone
 * landing here followed a stale external link or mistyped — which means the
 * useful thing to show is the way back in, not an apology.
 */
export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink py-32 text-white">
      <div
        aria-hidden
        className="grain pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 20% 100%, rgba(198,161,91,0.24), transparent 62%), radial-gradient(45% 40% at 85% 0%, rgba(120,140,175,0.16), transparent 68%)",
        }}
      />

      <Container size="wide" className="relative">
        <Reveal className="flex items-center gap-3">
          <span aria-hidden className="h-px w-8 bg-gold" />
          <span className="type-eyebrow text-gold-bright">Error 404</span>
        </Reveal>

        <TextReveal
          as="h1"
          immediate
          delay={0.15}
          lines={["This page is not", "where it used to be."]}
          className="type-display mt-7 max-w-4xl text-[length:var(--text-display-lg)] text-white"
        />

        <Reveal delay={0.3}>
          <p className="type-lede mt-8 max-w-xl text-white/60">
            The link you followed may be from the previous version of this site. Everything
            is still here — {productCount} products, eight solution disciplines and nine
            industries — just at a new address.
          </p>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-11 flex flex-wrap gap-3">
            <ButtonLink href="/" variant="gold" size="lg">
              Back to home
            </ButtonLink>
            <ButtonLink href="/products" variant="outline-invert" size="lg">
              Browse products
            </ButtonLink>
            <ButtonLink href="/contact" variant="ghost" size="lg" className="text-white/70 hover:text-white">
              Contact us
              <ArrowUpRight
                className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={0.5}>
          <nav aria-label="Site sections" className="mt-16 border-t border-line-invert pt-10">
            <p className="type-eyebrow text-white/35">Or jump to a section</p>
            <ul className="mt-6 flex flex-wrap gap-3">
              {navigation.map((group) => (
                <li key={group.href}>
                  <Link
                    href={group.href}
                    className="inline-flex items-center rounded-full border border-white/20 px-5 py-2.5 text-[0.875rem] text-white/70 transition-colors duration-500 hover:border-white hover:bg-white hover:text-ink"
                  >
                    {group.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Reveal>
      </Container>
    </section>
  );
}
