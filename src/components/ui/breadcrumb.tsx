import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export type Crumb = { label: string; href: string };

/** Breadcrumb trail. Rendered on every page below the top level (PRD §21). */
export function Breadcrumb({
  trail,
  current,
  invert = false,
  className,
}: {
  trail: Crumb[];
  current: string;
  invert?: boolean;
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={cn(className)}>
      <ol className="flex flex-wrap items-center gap-2 text-[0.75rem]">
        {trail.map((crumb, index) => (
          <li key={crumb.href} className="flex items-center gap-2">
            {index === 0 && (
              <ArrowLeft
                className={invert ? "size-3.5 text-white/40" : "size-3.5 text-ink-300"}
                aria-hidden
              />
            )}
            <Link
              href={crumb.href}
              className={
                invert
                  ? "text-white/50 transition-colors hover:text-white"
                  : "text-ink-400 transition-colors hover:text-ink"
              }
            >
              {crumb.label}
            </Link>
            <span aria-hidden className={invert ? "text-white/25" : "text-ink-300"}>
              /
            </span>
          </li>
        ))}
        <li className={invert ? "text-white/80" : "text-ink"} aria-current="page">
          {current}
        </li>
      </ol>
    </nav>
  );
}
