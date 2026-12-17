"use client";

import { useRef, type PointerEvent } from "react";

/** Reduced motion, Save-Data and slow connections keep the flat drawing. */
export function wantsModel() {
  const connection = (navigator as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return (
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !connection?.saveData &&
    !/2g|3g/.test(connection?.effectiveType ?? "")
  );
}

/** Drag sideways to turn a model. Vertical swipes still scroll the page. */
export function useDragTurn(turn: (degrees: number) => void, enabled: boolean) {
  const from = useRef<number | null>(null);
  const end = () => {
    from.current = null;
  };
  return {
    onPointerDown(event: PointerEvent<HTMLElement>) {
      if (!enabled || event.button !== 0 || (event.target as Element).closest("button")) return;
      from.current = event.clientX;
      event.currentTarget.setPointerCapture(event.pointerId);
    },
    onPointerMove(event: PointerEvent) {
      if (from.current === null) return;
      turn((from.current - event.clientX) * 0.35);
      from.current = event.clientX;
    },
    onPointerUp: end,
    onPointerCancel: end,
  };
}
