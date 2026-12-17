import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Ruled list of links. Rows are at least 56px tall for thumbs. On phones a long
 * list can become two columns of tiles, or single lines without the notes.
 */
export function LinkList({
  items,
  columns = 1,
  phone,
}: {
  items: { href: string; title: string; note?: string; lead?: React.ReactNode }[];
  columns?: 1 | 2 | 3;
  phone?: "tiles" | "lines";
}) {
  const cols = { 1: "", 2: "md:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3" }[columns];
  const tiles = phone === "tiles";
  return (
    <ul className={cn("grid gap-x-10 border-t", cols, tiles && "max-md:grid-cols-2 max-md:gap-2 max-md:border-t-0")}>
      {items.map((item) => (
        <li key={item.href} className={cn("border-b", tiles && "max-md:rounded-card max-md:border max-md:bg-paper")}>
          <Link
            href={item.href}
            className={cn(
              "group flex h-full min-h-14 items-center gap-4 py-4 transition-colors hover:text-navy",
              tiles && "max-md:flex-col max-md:items-start max-md:gap-3 max-md:p-3 max-md:active:bg-mist",
              phone === "lines" && "max-md:py-2",
            )}
          >
            {item.lead}
            <span className="min-w-0 flex-1">
              <span className="block font-medium">{item.title}</span>
              {item.note && (
                <span className={cn("mt-0.5 block text-[0.9375rem] leading-snug text-ink-2", phone && "max-md:hidden")}>
                  {item.note}
                </span>
              )}
            </span>
            <ChevronRight
              className={cn("size-5 shrink-0 text-ink-3 transition-transform group-hover:translate-x-0.5", tiles && "max-md:hidden")}
              strokeWidth={1.5}
              aria-hidden
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
