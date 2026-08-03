"use client";

import { Children } from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  children: React.ReactNode;
  /** Seconds for one full pass. Higher is slower. */
  duration?: number;
  reverse?: boolean;
  /** Pause the belt while the pointer is over it, so logos can be read. */
  pauseOnHover?: boolean;
  className?: string;
};

/**
 * Infinite horizontal belt. The track is duplicated and translated -50%, which
 * is why the loop is seamless — and why the copy is aria-hidden.
 *
 * CSS animation only: no rAF, no scroll listener, composited off the main thread.
 */
export function Marquee({
  children,
  duration = 46,
  reverse = false,
  pauseOnHover = true,
  className,
}: MarqueeProps) {
  const items = Children.toArray(children);

  return (
    <div
      className={cn("group relative w-full overflow-hidden mask-edges", className)}
    >
      <div
        className={cn(
          "flex w-max will-change-transform",
          pauseOnHover && "group-hover:[animation-play-state:paused]",
        )}
        style={{
          animation: `marquee-x ${duration}s linear infinite`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        <div className="flex shrink-0 items-center">{items}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {items}
        </div>
      </div>
    </div>
  );
}
