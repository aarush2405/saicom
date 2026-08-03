"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";
import { riseIn, stagger, viewport } from "@/lib/motion";

type RevealProps = HTMLMotionProps<"div"> & {
  /** Seconds to hold before the element starts moving. */
  delay?: number;
  as?: "div" | "section" | "li" | "article";
};

/** Fade-and-rise on scroll into view. The site's default entrance. */
export function Reveal({ delay = 0, className, children, ...props }: RevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={riseIn}
      transition={{ delay }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * Reveals its children one after another. Pair with <RevealItem> — plain
 * children will not animate, since the variants are inherited by name.
 */
export function RevealGroup({
  delay = 0,
  step = 0.08,
  className,
  children,
  ...props
}: RevealProps & { step?: number }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={stagger(delay, step)}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/** A child of <RevealGroup>. Inherits the parent's stagger timing. */
export function RevealItem({ className, children, ...props }: HTMLMotionProps<"div">) {
  return (
    <motion.div variants={riseIn} className={cn(className)} {...props}>
      {children}
    </motion.div>
  );
}
