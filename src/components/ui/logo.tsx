"use client";

import { useRef, type PointerEvent } from "react";
import { Crest } from "./crest";

/**
 * The crest tilts with the pointer and turns over when you reach it, by mouse,
 * tap or keyboard. The name is text, so it stays legible at this size.
 */
export function Logo() {
  const ref = useRef<HTMLSpanElement>(null);

  const spin = () => ref.current?.setAttribute("data-spin", "");
  const tilt = (event: PointerEvent) => {
    const el = ref.current;
    if (!el || event.pointerType === "touch") return;
    const box = el.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    el.style.setProperty("--ry", `${(x * 26).toFixed(1)}deg`);
    el.style.setProperty("--rx", `${(-y * 26).toFixed(1)}deg`);
  };
  const rest = () => {
    ref.current?.style.removeProperty("--ry");
    ref.current?.style.removeProperty("--rx");
  };

  return (
    <span
      ref={ref}
      className="logo"
      onPointerEnter={spin}
      onPointerDown={spin}
      onPointerMove={tilt}
      onPointerLeave={rest}
      onAnimationEnd={(event) => {
        if (event.animationName === "crest-flip") ref.current?.removeAttribute("data-spin");
      }}
    >
      <span className="logo-stage">
        <Crest />
        <span className="logo-glint" />
      </span>
      <span className="logo-word leading-none">
        <span className="block text-lg font-semibold tracking-[-0.01em] text-navy">Saicom</span>
        <span className="mt-1 block text-[0.8125rem] text-ink-2">Technologies</span>
      </span>
    </span>
  );
}
