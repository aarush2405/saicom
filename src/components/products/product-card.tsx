import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { categoryLabel, type Product } from "@/content/catalogue";

/**
 * Catalogue tile.
 *
 * Product shots are studio cut-outs on white, so they are `object-contain` on a
 * tinted plate rather than cropped to fill — cropping a camera body to a card
 * edge loses the one thing the buyer is looking at.
 */
export function ProductCard({
  product,
  priority = false,
  className,
}: {
  product: Product;
  /** Only the first row of the first group should preload. */
  priority?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-paper",
        "transition-[transform,box-shadow,border-color] duration-700 ease-[var(--ease-out-expo)]",
        "hover:-translate-y-1 hover:border-transparent hover:shadow-[var(--shadow-lifted)]",
        className,
      )}
    >
      <div className="relative aspect-[3/2] overflow-hidden bg-paper-tint">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority={priority}
            loading={priority ? undefined : "lazy"}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 22vw"
            className="object-contain p-4 transition-transform duration-[1.1s] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
          />
        ) : (
          <div
            aria-hidden
            className="grain absolute inset-0"
            style={{
              background:
                "radial-gradient(70% 60% at 30% 20%, rgba(198,161,91,0.20), transparent 62%), linear-gradient(155deg, #f7f6f3 0%, #e2ded4 100%)",
            }}
          />
        )}

        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(90% 70% at 50% 100%, rgba(198,161,91,0.14), transparent 60%)",
          }}
        />
      </div>

      <div className="flex flex-1 flex-col border-t border-line p-5">
        <p className="type-eyebrow text-[0.5625rem] text-gold-deep">
          {categoryLabel(product)}
        </p>
        <h3 className="mt-3 flex-1 font-display text-[1.25rem] font-light leading-[1.15] text-ink">
          {product.name}
        </h3>
        <span className="mt-5 inline-flex items-center gap-1.5 text-[0.6875rem] font-medium tracking-[0.02em] text-ink-400 transition-colors duration-500 group-hover:text-gold-deep">
          Enquire
          <ArrowUpRight
            className="size-3 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden
          />
        </span>
      </div>
    </Link>
  );
}
