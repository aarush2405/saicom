import type { Transition, Variants } from "motion/react";

/**
 * Shared motion language. Every reveal on the site pulls its easing and
 * duration from here so the whole page moves with one hand.
 */

/** Slow out-expo. Fast start, long elegant settle. */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
/** Symmetrical ease for hovers and small state changes. */
export const EASE_INOUT = [0.65, 0, 0.35, 1] as const;

export const DURATION = {
  micro: 0.25,
  fast: 0.5,
  base: 0.9,
  slow: 1.4,
} as const;

export const transition: Transition = {
  duration: DURATION.base,
  ease: EASE_OUT,
};

/** Fade + rise. The default section entrance. */
export const riseIn: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition },
};

/** Parent that staggers its children's entrances. */
export const stagger = (delayChildren = 0, staggerChildren = 0.08): Variants => ({
  hidden: {},
  visible: { transition: { delayChildren, staggerChildren } },
});

/** A line of type sliding out from behind its own mask. */
export const maskUp: Variants = {
  hidden: { y: "110%" },
  visible: { y: "0%", transition: { duration: DURATION.slow, ease: EASE_OUT } },
};

/** Viewport config shared by scroll-triggered reveals. */
export const viewport = { once: true, margin: "-12% 0px -12% 0px" } as const;
