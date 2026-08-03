"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { EASE_OUT } from "@/lib/motion";
import { industries } from "@/content/industries";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * An index-style list rather than a card grid — nine equal cards would be
 * visual noise, whereas a list of nine names reads as range.
 * Hovering a row lights it and surfaces that sector's specific pressure.
 */
export function Industries() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section
      className="relative overflow-hidden bg-ink py-[clamp(6rem,12vw,11rem)] text-white"
      aria-labelledby="industries-heading"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(50% 45% at 85% 10%, rgba(198,161,91,0.16), transparent 68%)",
        }}
      />

      <Container size="wide" className="relative">
        <SectionHeading
          eyebrow="Industries"
          lines={["Built for the buildings", "that cannot go dark."]}
          lede="A hospital, a plant and a data centre fail in completely different ways. We specify to the failure mode, not to a product list."
          invert
          className="max-w-2xl"
        />

        <h2 id="industries-heading" className="sr-only">
          Industries we serve
        </h2>

        <ul
          className="mt-16 border-t border-line-invert"
          onMouseLeave={() => setActive(null)}
        >
          {industries.map((industry, index) => (
            <motion.li
              key={industry.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: index * 0.04, ease: EASE_OUT }}
              className="border-b border-line-invert"
            >
              <Link
                href={`/industries/${industry.slug}`}
                onMouseEnter={() => setActive(industry.slug)}
                onFocus={() => setActive(industry.slug)}
                className="group relative flex items-center gap-6 py-6 transition-colors duration-500 lg:py-7"
              >
                {/* Gold wash that fills the row from the left */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 -inset-x-6 origin-left scale-x-0 rounded-lg bg-white/[0.04] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
                />

                <span className="type-eyebrow relative w-10 shrink-0 text-white/25 transition-colors duration-500 group-hover:text-gold">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="relative flex-1 font-display text-[clamp(1.75rem,3.6vw,3rem)] font-light leading-none text-white/85 transition-colors duration-500 group-hover:text-white">
                  {industry.title}
                </span>

                <AnimatePresence mode="wait">
                  {active === industry.slug && (
                    <motion.span
                      key={industry.slug}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 12 }}
                      transition={{ duration: 0.35, ease: EASE_OUT }}
                      className="relative hidden max-w-xs text-right text-[0.8125rem] leading-relaxed text-white/45 lg:block"
                    >
                      {industry.note}
                    </motion.span>
                  )}
                </AnimatePresence>

                <ArrowUpRight
                  className="relative size-5 shrink-0 text-white/25 transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold"
                  aria-hidden
                />
              </Link>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
