import Image from "next/image";
import Link from "next/link";
import { ImageOff, Wrench } from "lucide-react";
import { categoryLabel, type Product } from "@/content/catalogue";
import { cn } from "@/lib/utils";

/** Photo over name. Two to a row on phones. */
export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex h-full flex-col rounded-card border bg-paper transition-colors hover:border-navy active:border-navy"
    >
      <span className="block border-b p-3 sm:p-4">
        {product.image ? (
          <Image src={product.image} alt="" width={600} height={400} className="aspect-3/2 size-full object-contain" />
        ) : (
          <span className="flex aspect-3/2 size-full items-center justify-center text-ink-3">
            {product.group === "Services" ? (
              <Wrench className="size-8" strokeWidth={1.25} aria-hidden />
            ) : (
              <ImageOff className="size-8" strokeWidth={1.25} aria-hidden />
            )}
          </span>
        )}
      </span>
      <span className="min-w-0 flex-1 p-3 sm:p-4">
        <span className="block font-medium leading-snug [overflow-wrap:anywhere] group-hover:text-navy max-sm:text-[0.9375rem]">{product.name}</span>
        <span className="mt-1 block text-sm leading-snug text-ink-2 max-sm:hidden">{categoryLabel(product)}</span>
      </span>
    </Link>
  );
}

export function ProductGrid({ products, swipe = false }: { products: Product[]; swipe?: boolean }) {
  return (
    <ul
      tabIndex={swipe ? -1 : undefined}
      className={cn("grid grid-cols-2 gap-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4", swipe && "swipe [--swipe:44%]")}
    >
      {products.map((product) => (
        <li key={product.slug} className="min-w-0">
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
