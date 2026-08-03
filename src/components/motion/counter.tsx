"use client";

import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useSpring } from "motion/react";

type CounterProps = {
  value: number;
  suffix?: string;
  className?: string;
};

const format = (n: number, suffix: string) =>
  `${Math.round(n).toLocaleString("en-IN")}${suffix}`;

/**
 * Counts up once when scrolled into view.
 *
 * Writes to the DOM node directly rather than through React state — a 60fps
 * counter that re-renders every frame is a jank machine. The final value is
 * what renders on the server, so it stays correct with JS off; the client
 * rewinds to zero on mount only when it is actually going to animate.
 */
export function Counter({ value, suffix = "", className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: 1800, bounce: 0 });

  // Rewind to zero on mount, but only if motion is welcome.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (ref.current) ref.current.textContent = format(0, suffix);
  }, [suffix]);

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, motionValue, value]);

  useEffect(() => {
    return spring.on("change", (latest) => {
      if (ref.current) ref.current.textContent = format(latest, suffix);
    });
  }, [spring, suffix]);

  return (
    <span ref={ref} className={className}>
      {format(value, suffix)}
    </span>
  );
}
