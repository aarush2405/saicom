import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Partner } from "@/content/partners";

/** Static grid, or two rows to swipe on phones. Supplied logos sit on white, so the tiles stay white. */
export function LogoGrid({ items, small = false, swipe = false }: { items: Partner[]; small?: boolean; swipe?: boolean }) {
  return (
    <ul
      tabIndex={swipe ? -1 : undefined}
      className={cn(
        swipe && "swipe-rows",
        small
          ? "grid grid-cols-4 gap-2 sm:grid-cols-5 lg:grid-cols-7"
          : "grid grid-cols-4 gap-2 sm:gap-3 lg:grid-cols-8",
      )}
    >
      {items.map((item) => (
        <li
          key={item.slug}
          className={`flex items-center justify-center rounded-card border bg-paper p-2 sm:p-3 ${small ? "h-16 sm:h-20" : "aspect-square"}`}
        >
          <Image
            src={item.logo}
            alt={item.name}
            width={item.width}
            height={item.height}
            className="max-h-full w-auto object-contain"
          />
        </li>
      ))}
    </ul>
  );
}
