import Image from "next/image";
import type { Partner } from "@/content/partners";

/** Static grid. Supplied logos sit on white, so the tiles stay white. */
export function LogoGrid({ items, small = false }: { items: Partner[]; small?: boolean }) {
  return (
    <ul
      className={
        small
          ? "grid grid-cols-4 gap-2 sm:grid-cols-5 lg:grid-cols-7"
          : "grid grid-cols-4 gap-2 sm:gap-3 lg:grid-cols-8"
      }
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
