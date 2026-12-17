"use client";

import { useState } from "react";
import Link from "next/link";
import { Crest } from "@/components/ui/crest";
import { cn } from "@/lib/utils";

const ARMS = [
  { part: "camera", label: "Camera", text: "CCTV and surveillance", href: "/solutions/cctv", spot: "left-[26%] top-0 h-[30%] w-[48%]" },
  { part: "flame", label: "Flame", text: "Fire and safety", href: "/solutions/fire-safety", spot: "right-0 top-[26%] h-[48%] w-[30%]" },
  { part: "computer", label: "Computer", text: "Automation and IT", href: "/solutions/automation", spot: "bottom-0 left-[26%] h-[30%] w-[48%]" },
  { part: "radio", label: "Radio", text: "Telecom, where we started", href: "/solutions/telecom", spot: "left-0 top-[26%] h-[48%] w-[30%]" },
] as const;

/** The crest at full size. Each arm lifts out and leads to the work it stands for. */
export function CrestExplorer() {
  const [on, setOn] = useState<string | undefined>();
  return (
    <div className="crest-explorer">
      <div className="relative mx-auto w-fit">
        <Crest size="clamp(15rem, 24vw, 20rem)" lit={on} />
        {ARMS.map((arm) => (
          <Link
            key={arm.part}
            href={arm.href}
            tabIndex={-1}
            aria-hidden
            onPointerEnter={() => setOn(arm.part)}
            onPointerLeave={() => setOn(undefined)}
            className={cn("absolute", arm.spot)}
          />
        ))}
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-x-6">
        {ARMS.map((arm) => (
          <li key={arm.part} className="border-t border-line-invert">
            <Link
              href={arm.href}
              onPointerEnter={() => setOn(arm.part)}
              onPointerLeave={() => setOn(undefined)}
              onFocus={() => setOn(arm.part)}
              onBlur={() => setOn(undefined)}
              className={cn("block py-2.5 transition-colors", on === arm.part && "text-gold")}
            >
              <span className="block font-medium">{arm.label}</span>
              <span className="block text-[0.9375rem] text-white/80">{arm.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
