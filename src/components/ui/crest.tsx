import type { CSSProperties } from "react";
import "./crest.css";

const PARTS = [
  { id: "camera", dx: 0, dy: -1 },
  { id: "flame", dx: 1, dy: 0 },
  { id: "computer", dx: 0, dy: 1 },
  { id: "radio", dx: -1, dy: 0 },
  { id: "s", dx: 0, dy: 0 },
] as const;

/** The crest as five stacked pieces. Decorative: name it in the parent. */
export function Crest({ size = 44, lit }: { size?: number | string; lit?: string }) {
  return (
    <span
      className="crest"
      data-lit={lit}
      style={{ "--crest-size": typeof size === "number" ? `${size}px` : size } as CSSProperties}
      aria-hidden
    >
      {PARTS.map((part, i) => (
        <span
          key={part.id}
          className="crest-part"
          data-part={part.id}
          data-on={lit === part.id ? "" : undefined}
          style={{ "--i": i, "--dx": part.dx, "--dy": part.dy } as CSSProperties}
        />
      ))}
    </span>
  );
}
