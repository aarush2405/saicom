"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { story } from "@/content/company";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Parallax } from "@/components/motion/parallax";

export function Story() {
  const timeline = useRef<HTMLOListElement>(null);

  // The gold rule draws itself as the timeline scrolls through the viewport.
  const { scrollYProgress } = useScroll({
    target: timeline,
    offset: ["start 75%", "end 65%"],
  });
  const height = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "100%"]), {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section className="bg-paper py-[clamp(6rem,12vw,11rem)]" aria-labelledby="story-heading">
      <Container size="wide">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          {/* ---- Left: heading, image, pillars ---- */}
          <div className="lg:col-span-6 lg:pr-8">
            <SectionHeading
              eyebrow={story.eyebrow}
              lines={["Two decades of getting", "it right the first time."]}
            />

            <div className="mt-9 max-w-xl space-y-5">
              {story.body.map((paragraph) => (
                <Reveal key={paragraph.slice(0, 24)} delay={0.1}>
                  <p className="text-[0.9375rem] leading-[1.75] text-ink-600">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            {/* Photography slot.
                TODO(client): supply an install or team photograph, 4:5 portrait. */}
            <Parallax distance={26} className="mt-14 hidden lg:block">
              <figure className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-[var(--radius-card)] bg-paper-deep">
                <div
                  aria-hidden
                  className="grain absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(85% 70% at 25% 15%, rgba(198,161,91,0.28), transparent 60%), linear-gradient(160deg, #efece6 0%, #d9d4c9 100%)",
                  }}
                />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7">
                  <span className="type-eyebrow text-ink-400">Mumbai · Since {String(story.timeline[0].year)}</span>
                  <span className="type-eyebrow text-ink-300">Image slot</span>
                </figcaption>
              </figure>
            </Parallax>

            <RevealGroup className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-3">
              {story.pillars.map((pillar) => (
                <RevealItem key={pillar.title} className="bg-paper p-7">
                  <h3 className="font-display text-2xl font-light text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[0.8125rem] leading-relaxed text-ink-400">
                    {pillar.body}
                  </p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          {/* ---- Right: timeline ---- */}
          <div className="lg:col-span-6 lg:pl-6">
            <h3 id="story-heading" className="type-eyebrow text-ink-300">
              Milestones
            </h3>

            <ol ref={timeline} className="relative mt-10 pl-10">
              {/* Static track */}
              <span aria-hidden className="absolute left-[3px] top-2 h-full w-px bg-line" />
              {/* Progress rule */}
              <motion.span
                aria-hidden
                style={{ height }}
                className="absolute left-[3px] top-2 w-px origin-top bg-gradient-to-b from-gold via-gold to-gold/20"
              />

              {story.timeline.map((entry, index) => (
                <motion.li
                  key={entry.year}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-20% 0px -20% 0px" }}
                  transition={{ duration: 0.8, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="relative pb-12 last:pb-0"
                >
                  <span
                    aria-hidden
                    className="absolute -left-10 top-[0.4rem] size-[7px] rounded-full bg-gold ring-4 ring-paper"
                  />
                  <p className="font-display text-[2.25rem] font-light leading-none text-ink">
                    {entry.year}
                  </p>
                  <p className="type-eyebrow mt-3 text-gold-deep">{entry.label}</p>
                  <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-ink-400">
                    {entry.body}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
