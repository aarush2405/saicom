"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Cctv,
  Clock,
  Fingerprint,
  Flame,
  Network,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { solutions } from "@/content/solutions";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";

/** Explicit map rather than a dynamic lookup, so tree-shaking still works. */
const icons: Record<string, LucideIcon> = {
  Cctv,
  Flame,
  Fingerprint,
  ShieldCheck,
  Network,
  Sparkles,
  Clock,
  PhoneCall,
};

export function Solutions() {
  return (
    <section
      id="solutions"
      className="relative overflow-hidden bg-paper-tint py-[clamp(6rem,12vw,11rem)]"
      aria-labelledby="solutions-heading"
    >
      <Container size="wide">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="What we do"
            lines={["Eight disciplines.", "One accountable partner."]}
            lede="Most sites need three or four of these at once. We specify, install and maintain all eight in-house, so there is no gap between vendors to fall through."
            className="max-w-2xl"
          />
          <ButtonLink href="/solutions" variant="outline" className="shrink-0">
            All Solutions
            <ArrowUpRight className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </ButtonLink>
        </div>

        <h2 id="solutions-heading" className="sr-only">
          Solutions
        </h2>

        <RevealGroup
          as="div"
          step={0.06}
          className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {solutions.map((solution) => {
            const Icon = icons[solution.icon] ?? ShieldCheck;

            return (
              <RevealItem
                key={solution.slug}
                className={cn(solution.featured && "lg:col-span-2")}
              >
                <Link
                  href={`/solutions/${solution.slug}`}
                  className={cn(
                    "group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)]",
                    "border border-line bg-paper p-8 lg:p-10",
                    "transition-[transform,box-shadow,border-color] duration-700 ease-[var(--ease-out-expo)]",
                    "hover:-translate-y-1 hover:border-transparent hover:shadow-[var(--shadow-lifted)]",
                  )}
                >
                  {/* Gradient glow, revealed on hover */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(90% 70% at 12% 0%, rgba(198,161,91,0.16), transparent 62%)",
                    }}
                  />

                  <span className="relative flex items-start justify-between">
                    <span className="inline-flex size-12 items-center justify-center rounded-full border border-line bg-paper-tint text-ink transition-colors duration-500 group-hover:border-gold/40 group-hover:bg-gold/10 group-hover:text-gold-deep">
                      <Icon className="size-5" strokeWidth={1.4} aria-hidden />
                    </span>
                    <ArrowUpRight
                      className="size-5 -translate-x-1 translate-y-1 text-ink-300 opacity-0 transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-gold-deep group-hover:opacity-100"
                      aria-hidden
                    />
                  </span>

                  <h3 className="relative mt-9 font-display text-[length:var(--text-display-sm)] font-light leading-[1.05] text-ink">
                    {solution.title}
                  </h3>

                  <p
                    className={cn(
                      "relative mt-4 text-[0.9375rem] leading-relaxed text-ink-400",
                      solution.featured && "max-w-lg",
                    )}
                  >
                    {solution.summary}
                  </p>

                  <ul className="relative mt-7 flex flex-wrap gap-x-2 gap-y-2 pt-1">
                    {solution.capabilities.map((capability) => (
                      <li
                        key={capability}
                        className="rounded-full border border-line px-3 py-1.5 text-[0.6875rem] font-medium tracking-[0.02em] text-ink-400 transition-colors duration-500 group-hover:border-line-strong group-hover:text-ink-600"
                      >
                        {capability}
                      </li>
                    ))}
                  </ul>

                  {/* Gold rule that sweeps in along the base */}
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
                  />
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>
    </section>
  );
}
