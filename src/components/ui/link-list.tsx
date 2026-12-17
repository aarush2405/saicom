import Link from "next/link";
import { ChevronRight } from "lucide-react";

/** Ruled list of links. Rows are at least 56px tall for thumbs. */
export function LinkList({
  items,
  columns = 1,
}: {
  items: { href: string; title: string; note?: string; lead?: React.ReactNode }[];
  columns?: 1 | 2 | 3;
}) {
  const cols = { 1: "", 2: "md:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3" }[columns];
  return (
    <ul className={`grid gap-x-10 border-t ${cols}`}>
      {items.map((item) => (
        <li key={item.href} className="border-b">
          <Link
            href={item.href}
            className="group flex h-full min-h-14 items-center gap-4 py-4 transition-colors hover:text-navy"
          >
            {item.lead}
            <span className="min-w-0 flex-1">
              <span className="block font-medium">{item.title}</span>
              {item.note && (
                <span className="mt-0.5 block text-[0.9375rem] leading-snug text-ink-2">
                  {item.note}
                </span>
              )}
            </span>
            <ChevronRight
              className="size-5 shrink-0 text-ink-3 transition-transform group-hover:translate-x-0.5"
              strokeWidth={1.5}
              aria-hidden
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
