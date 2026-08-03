"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { EASE_OUT } from "@/lib/motion";
import { site } from "@/content/site";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { TextReveal } from "@/components/motion/text-reveal";

/**
 * Drop a looping, muted, poster-backed MP4 at this path in /public and the hero
 * plays it behind the gradient. Until then the generated backdrop stands in.
 * TODO(client): supply hero footage (H.264, ~8s loop, <3MB, 1920×1080).
 */
const HERO_VIDEO: string | null = null;
const HERO_POSTER: string | null = null;

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  /* --- Cursor parallax (PRD §7) ------------------------------------------ */
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 60, damping: 20, mass: 0.6 });
  const springY = useSpring(pointerY, { stiffness: 60, damping: 20, mass: 0.6 });

  const glowX = useTransform(springX, [-0.5, 0.5], [-48, 48]);
  const glowY = useTransform(springY, [-0.5, 0.5], [-32, 32]);
  const gridX = useTransform(springX, [-0.5, 0.5], [16, -16]);
  const gridY = useTransform(springY, [-0.5, 0.5], [12, -12]);

  useEffect(() => {
    if (reduced) return;
    const onMove = (e: PointerEvent) => {
      pointerX.set(e.clientX / window.innerWidth - 0.5);
      pointerY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [pointerX, pointerY, reduced]);

  /* --- Scroll: backdrop scales up, content lifts and fades ---------------- */
  useEffect(() => {
    if (reduced) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const scrub = {
        trigger: root.current,
        start: "top top",
        end: "bottom top",
        scrub: 0.6,
      } as const;

      gsap.to(backdrop.current, {
        scale: 1.14,
        yPercent: 8,
        ease: "none",
        scrollTrigger: scrub,
      });

      gsap.to(content.current, {
        yPercent: -18,
        opacity: 0,
        ease: "none",
        scrollTrigger: { ...scrub, end: "70% top" },
      });
    }, root);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={root}
      className="relative flex h-[100svh] min-h-[38rem] items-end overflow-hidden bg-ink"
      aria-label="Introduction"
    >
      {/* ---------------- Backdrop ---------------- */}
      <div ref={backdrop} className="absolute inset-0 will-change-transform">
        {HERO_VIDEO ? (
          <video
            className="size-full object-cover"
            src={HERO_VIDEO}
            poster={HERO_POSTER ?? undefined}
            autoPlay
            loop
            muted
            playsInline
            aria-hidden
          />
        ) : (
          <div className="absolute inset-0 bg-ink" aria-hidden />
        )}

        {/* Gold horizon, drifting with the cursor */}
        <motion.div
          aria-hidden
          style={reduced ? undefined : { x: glowX, y: glowY }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(72% 58% at 22% 88%, rgba(198,161,91,0.30) 0%, transparent 62%), radial-gradient(56% 46% at 82% 12%, rgba(120,140,175,0.20) 0%, transparent 66%)",
            }}
          />
        </motion.div>

        {/* Surveying grid — a quiet nod to site plans and camera coverage */}
        <motion.div
          aria-hidden
          style={reduced ? undefined : { x: gridX, y: gridY }}
          className="absolute -inset-8 opacity-[0.13]"
        >
          <div
            className="size-full"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "clamp(64px, 7vw, 108px) clamp(64px, 7vw, 108px)",
              maskImage:
                "radial-gradient(120% 90% at 50% 40%, #000 20%, transparent 78%)",
              WebkitMaskImage:
                "radial-gradient(120% 90% at 50% 40%, #000 20%, transparent 78%)",
            }}
          />
        </motion.div>

        {/* Legibility scrim + grain */}
        <div
          aria-hidden
          className="grain absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/25"
        />
      </div>

      {/* ---------------- Content ---------------- */}
      <div ref={content} className="relative w-full pb-20 pt-32 sm:pb-24 lg:pb-28">
        <Container size="wide">
          <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div className="max-w-4xl">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.35, ease: EASE_OUT }}
                className="type-eyebrow flex items-center gap-3 text-gold-bright"
              >
                <span aria-hidden className="h-px w-8 bg-gold" />
                Security · Surveillance · Automation · IT
              </motion.p>

              <TextReveal
                as="h1"
                immediate
                delay={0.45}
                lines={["Engineering", <>Secure Futures.</>]}
                className="type-display mt-7 text-[length:var(--text-display-xl)] text-white"
                lineClassName="[&>em]:not-italic"
              />

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1.05, ease: EASE_OUT }}
                className="type-lede mt-8 max-w-xl text-white/65"
              >
                {site.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1.2, ease: EASE_OUT }}
                className="mt-11 flex flex-wrap items-center gap-3"
              >
                <ButtonLink href="/solutions" variant="gold" size="lg">
                  Explore Solutions
                  <ArrowRight
                    className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1"
                    aria-hidden
                  />
                </ButtonLink>
                <ButtonLink href="/products" variant="outline-invert" size="lg">
                  Browse Products
                </ButtonLink>
                <ButtonLink href="/contact" variant="ghost" size="lg" className="text-white/70 hover:text-white">
                  Book Consultation
                  <ArrowUpRight
                    className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden
                  />
                </ButtonLink>
              </motion.div>
            </div>

            {/* Meta column — establishes scale without a paragraph of copy */}
            <motion.dl
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.35, ease: EASE_OUT }}
              className="flex gap-10 border-t border-line-invert pt-6 lg:shrink-0 lg:flex-col lg:gap-6 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0"
            >
              {[
                { term: "Established", detail: String(site.foundedYear) },
                { term: "Headquarters", detail: "Mumbai, India" },
                { term: "Coverage", detail: "Pan-India" },
              ].map((item) => (
                <div key={item.term}>
                  <dt className="type-eyebrow text-white/35">{item.term}</dt>
                  <dd className="mt-2 font-display text-2xl font-light text-white">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>
        </Container>
      </div>

      {/* ---------------- Scroll indicator ---------------- */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
        className="pointer-events-none absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex"
        aria-hidden
      >
        <span className="type-eyebrow text-[0.5625rem] text-white/40">Scroll</span>
        <span className="relative h-12 w-px overflow-hidden bg-white/15">
          <span
            className="absolute inset-x-0 top-0 h-1/2 bg-gold"
            style={{ animation: "scroll-hint 2.4s var(--ease-inout-soft) infinite" }}
          />
        </span>
      </motion.div>
    </section>
  );
}
