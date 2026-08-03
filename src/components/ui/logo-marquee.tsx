"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Partner } from "@/content/partners";
import { Marquee } from "@/components/ui/marquee";

type LogoMarqueeProps = {
  items: Partner[];
  /** Seconds per pass. Higher is slower. */
  duration?: number;
  reverse?: boolean;
  /** `ink` for the dark-ground client wall, `paper` for the light brand wall. */
  tone?: "paper" | "ink";
  /** Split into two counter-running belts instead of one. */
  rows?: 1 | 2;
  className?: string;
};

/**
 * Infinite logo belt.
 *
 * The supplied logos are raster files on white with wildly inconsistent
 * padding, so each sits in a fixed plate with `object-contain` rather than
 * being scaled to a common width — that is the only way a 4:1 wordmark and a
 * 1:1 roundel can share a row without one of them looking broken.
 *
 * Logos render desaturated and lift to full colour on hover, which keeps a wall
 * of 28 competing brand palettes from shouting over the page.
 */
export function LogoMarquee({
  items,
  duration = 52,
  reverse = false,
  tone = "paper",
  rows = 1,
  className,
}: LogoMarqueeProps) {
  const belts =
    rows === 2
      ? [items.slice(0, Math.ceil(items.length / 2)), items.slice(Math.ceil(items.length / 2))]
      : [items];

  return (
    <div className={cn("space-y-4", className)}>
      {belts.map((belt, index) => (
        <Marquee
          key={index}
          duration={index === 1 ? duration * 1.22 : duration}
          reverse={index === 1 ? !reverse : reverse}
        >
          {belt.map((item) => (
            <div
              key={item.slug}
              title={item.name}
              className={cn(
                "group/logo relative mx-2 flex h-24 w-48 shrink-0 items-center justify-center rounded-2xl border p-6 transition-colors duration-500 sm:h-28 sm:w-56",
                // The supplied logos are JPEGs matted on white, so on the dark
                // ground they get a white plate rather than a glass one.
                tone === "ink"
                  ? "border-white/10 bg-white/90 hover:border-white/40 hover:bg-white"
                  : "border-line bg-paper hover:border-line-strong",
              )}
            >
              <Image
                src={item.logo}
                alt={item.name}
                width={item.width}
                height={item.height}
                loading="lazy"
                sizes="224px"
                className="max-h-full w-auto object-contain opacity-75 grayscale transition-[filter,opacity] duration-500 group-hover/logo:opacity-100 group-hover/logo:grayscale-0"
              />
            </div>
          ))}
        </Marquee>
      ))}
    </div>
  );
}
