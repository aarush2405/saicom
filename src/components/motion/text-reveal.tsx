"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { maskUp, stagger, viewport } from "@/lib/motion";

type TextRevealProps = {
  /** One entry per visual line. Line breaks are a design decision, not a guess. */
  lines: React.ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  step?: number;
  /** Animate immediately on mount rather than waiting for the viewport. */
  immediate?: boolean;
  as?: "h1" | "h2" | "h3" | "p" | "div";
};

/**
 * Type that slides up from behind its own mask, one line at a time.
 *
 * Each line renders as a real text node inside an overflow-hidden box, so the
 * full heading is present for screen readers and crawlers even mid-animation.
 */
export function TextReveal({
  lines,
  className,
  lineClassName,
  delay = 0,
  step = 0.09,
  immediate = false,
  as: Tag = "div",
}: TextRevealProps) {
  const MotionTag = motion[Tag];
  const trigger = immediate
    ? { animate: "visible" as const }
    : { whileInView: "visible" as const, viewport };

  return (
    <MotionTag
      initial="hidden"
      variants={stagger(delay, step)}
      className={cn(className)}
      {...trigger}
    >
      {lines.map((line, index) => (
        <span key={index} className="mask-line">
          <motion.span variants={maskUp} className={cn("block", lineClassName)}>
            {line}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
