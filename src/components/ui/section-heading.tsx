import { cn } from "@/lib/utils";
import { TextReveal } from "@/components/motion/text-reveal";
import { Reveal } from "@/components/motion/reveal";

type SectionHeadingProps = {
  /** Small-caps label above the heading. Every section has one. */
  eyebrow: string;
  /** One entry per visual line — line breaks are art-directed, not automatic. */
  lines: React.ReactNode[];
  lede?: string;
  align?: "left" | "center";
  invert?: boolean;
  className?: string;
  /** Heading level. Only the hero uses h1. */
  as?: "h2" | "h3";
};

/** The eyebrow + masked-line heading + lede unit that opens every section. */
export function SectionHeading({
  eyebrow,
  lines,
  lede,
  align = "left",
  invert = false,
  className,
  as = "h2",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <Reveal className="flex items-center gap-3">
        <span
          aria-hidden
          className={cn(
            "h-px w-8",
            invert ? "bg-gold/70" : "bg-gold",
          )}
        />
        <span className={cn("type-eyebrow", invert ? "text-gold-bright" : "text-gold-deep")}>
          {eyebrow}
        </span>
      </Reveal>

      <TextReveal
        as={as}
        lines={lines}
        delay={0.08}
        className={cn(
          "type-display mt-6 text-[length:var(--text-display-md)]",
          invert ? "text-white" : "text-ink",
        )}
      />

      {lede && (
        <Reveal delay={0.2}>
          <p
            className={cn(
              "type-lede mt-7 max-w-2xl",
              align === "center" && "mx-auto",
              invert ? "text-white/60" : "text-ink-400",
            )}
          >
            {lede}
          </p>
        </Reveal>
      )}
    </div>
  );
}
