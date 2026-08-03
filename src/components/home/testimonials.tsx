"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Play, Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/motion";
import { testimonials } from "@/content/company";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";

/**
 * One quote at a time on a glass card, over a dark ground.
 * A wall of three cards asks the reader to choose; one asks them to read.
 */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  return (
    <section
      className="relative overflow-hidden bg-ink-800 py-[clamp(6rem,12vw,11rem)] text-white"
      aria-labelledby="testimonials-heading"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 20% 0%, rgba(198,161,91,0.14), transparent 65%), radial-gradient(50% 40% at 90% 100%, rgba(120,140,175,0.12), transparent 70%)",
        }}
      />

      <Container size="wide" className="relative">
        <SectionHeading
          eyebrow="Client voices"
          lines={["Repeat business is", "the only review that counts."]}
          invert
          className="max-w-2xl"
        />

        <h2 id="testimonials-heading" className="sr-only">
          Testimonials
        </h2>

        <Reveal className="mt-16">
          <figure className="relative overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl sm:p-12 lg:p-16">
            <Quote className="size-8 text-gold/60" aria-hidden />

            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5, ease: EASE_OUT }}
              >
                <blockquote className="mt-8 max-w-4xl font-display text-[clamp(1.5rem,3vw,2.5rem)] font-light leading-[1.25] text-white">
                  {current.quote}
                </blockquote>

                <figcaption className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="text-[0.9375rem] font-medium text-white">
                    {current.author}
                  </span>
                  <span aria-hidden className="h-4 w-px bg-white/20" />
                  <span className="text-[0.875rem] text-white/50">{current.role}</span>

                  {current.video && (
                    <a
                      href={current.video}
                      className="ml-auto inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[0.75rem] font-medium text-white transition-colors hover:border-gold hover:text-gold-bright"
                    >
                      <Play className="size-3.5" aria-hidden />
                      Watch testimonial
                    </a>
                  )}
                </figcaption>
              </motion.div>
            </AnimatePresence>

            {/* Selector */}
            <div className="mt-12 flex items-center gap-3">
              {testimonials.map((testimonial, i) => (
                <button
                  key={testimonial.role}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show testimonial ${i + 1} of ${testimonials.length}`}
                  aria-current={i === index}
                  className={cn(
                    "h-[2px] rounded-full transition-all duration-500 ease-[var(--ease-out-expo)]",
                    i === index ? "w-12 bg-gold" : "w-6 bg-white/20 hover:bg-white/40",
                  )}
                />
              ))}
            </div>
          </figure>
        </Reveal>

      </Container>
    </section>
  );
}
