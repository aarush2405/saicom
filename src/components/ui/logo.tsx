import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Brand lockup.
 *
 * The supplied logo is a raster crest matted on white, so it cannot sit on a
 * dark ground without carrying a white box with it. The rule is therefore:
 * crest on light surfaces, wordmark on dark. Both read as Saicom, neither
 * alters the artwork.
 *
 * TODO(client): a transparent SVG lockup (and a knockout version for dark
 * grounds) would let the crest appear everywhere — worth commissioning.
 */
export function Logo({
  invert = false,
  className,
}: {
  invert?: boolean;
  className?: string;
}) {
  if (invert) return <Wordmark className={className} invert />;

  return (
    <span className={cn("inline-flex items-center", className)}>
      <Image
        src="/logo.png"
        alt="Saicom Technologies"
        width={1444}
        height={887}
        priority
        sizes="160px"
        className="h-10 w-auto lg:h-11"
      />
    </span>
  );
}

/** Typographic mark used wherever the crest cannot go. */
export function Wordmark({
  invert = false,
  className,
}: {
  invert?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-baseline gap-[0.15em] leading-none", className)}>
      <span
        className={cn(
          "font-sans text-[1.0625rem] font-semibold uppercase tracking-[0.24em]",
          invert ? "text-white" : "text-ink",
        )}
      >
        Saicom
      </span>
      <span aria-hidden className="text-[1.0625rem] leading-none text-gold">
        .
      </span>
      <span className="sr-only">Saicom Technologies</span>
    </span>
  );
}
