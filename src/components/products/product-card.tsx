import Image from "next/image";
import Link from "next/link";
import { ImageOff, Wrench } from "lucide-react";
import { categoryLabel, type Product } from "@/content/catalogue";

/** A row with a thumbnail on phones, a card from 640px up. */
export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex h-full items-center gap-4 rounded-card border bg-paper p-3 transition-colors hover:border-navy sm:flex-col sm:items-stretch sm:gap-0 sm:p-0"
    >
      <span className="relative block h-16 w-24 shrink-0 overflow-hidden sm:h-auto sm:w-full sm:rounded-t-card sm:border-b sm:p-4">
        {product.image ? (
          <Image
            src={product.image}
            alt=""
            width={600}
            height={400}
            className="size-full object-contain sm:aspect-3/2"
          />
        ) : (
          <span className="flex size-full items-center justify-center text-ink-3 sm:aspect-3/2">
            {product.group === "Services" ? (
              <Wrench className="size-8" strokeWidth={1.25} aria-hidden />
            ) : (
              <ImageOff className="size-8" strokeWidth={1.25} aria-hidden />
            )}
          </span>
        )}
      </span>
      <span className="min-w-0 flex-1 sm:p-4">
        <span className="block font-medium leading-snug group-hover:text-navy">{product.name}</span>
        <span className="mt-1 block text-sm leading-snug text-ink-2">{categoryLabel(product)}</span>
      </span>
    </Link>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <li key={product.slug}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
