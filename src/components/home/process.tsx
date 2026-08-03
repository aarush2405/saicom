"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { process } from "@/content/company";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * Five-step engagement timeline (PRD §7).
 * Horizontal on desktop with a rule that draws left-to-right on scroll;
 * vertical on mobile, where a horizontal timeline would be unreadable.
 */
export function Process() {
  const track = useRef<HTMLOListElement>(null);

  const { scrollYProgress } = useScroll({
    target: track,
    offset: ["start 80%", "end 60%"],
  });
  const scaleX = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), {
    stiffness: 110,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section className="bg-paper py-[clamp(6rem,12vw,11rem)]" aria-labelledby="process-heading">
      <Container size="wide">
        <SectionHeading
          eyebrow="How we work"
          lines={["Five steps, and", "we stay after the last one."]}
          lede="Most failures in this industry happen at handover. Support is a stage of our process, not a department you get transferred to."
          className="max-w-2xl"
        />

        <h2 id="process-heading" className="sr-only">
          Our process
        </h2>

        <ol ref={track} className="relative mt-20 grid gap-10 md:grid-cols-5 md:gap-6">
          {/* Desktop rule: static track + drawn progress */}
          <span
            aria-hidden
            className="absolute left-0 right-0 top-[0.6875rem] hidden h-px bg-line md:block"
          />
          <motion.span
            aria-hidden
            style={{ scaleX }}
            className="absolute left-0 right-0 top-[0.6875rem] hidden h-px origin-left bg-gold md:block"
          />

          {process.map((stage, index) => (
            <motion.li
              key={stage.step}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px" }}
              transition={{ duration: 0.8, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative pl-8 md:pl-0 md:pr-6"
            >
              {/* Node */}
              <span
                aria-hidden
                className="absolute left-0 top-[0.4375rem] size-[9px] rounded-full bg-gold ring-4 ring-paper md:left-0 md:top-[0.4375rem]"
              />
              {/* Mobile track */}
              <span
                aria-hidden
                className="absolute left-1 top-4 h-[calc(100%+1.25rem)] w-px bg-line md:hidden"
              />

              <p className="type-eyebrow pt-0.5 text-ink-300 md:pt-8">{stage.step}</p>
              <h3 className="mt-3 font-display text-[1.875rem] font-light leading-none text-ink">
                {stage.title}
              </h3>
              <p className="mt-4 max-w-xs text-[0.875rem] leading-relaxed text-ink-400">
                {stage.body}
              </p>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
