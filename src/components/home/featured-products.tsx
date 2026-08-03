"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  categoryLabel,
  featuredProducts,
  productCount,
  productGroups,
} from "@/content/catalogue";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export function FeaturedProducts() {
  const [emblaRef, embla] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: true,
    skipSnaps: true,
  });

  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [progress, setProgress] = useState(0);

  const onUpdate = useCallback(() => {
    if (!embla) return;
    setCanPrev(embla.canScrollPrev());
    setCanNext(embla.canScrollNext());
    setProgress(Math.max(0, Math.min(1, embla.scrollProgress())));
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    onUpdate();
    embla.on("select", onUpdate).on("scroll", onUpdate).on("reInit", onUpdate);
    return () => {
      embla.off("select", onUpdate).off("scroll", onUpdate).off("reInit", onUpdate);
    };
  }, [embla, onUpdate]);

  return (
    <section
      className="overflow-hidden bg-paper py-[clamp(6rem,12vw,11rem)]"
      aria-labelledby="products-heading"
    >
      <Container size="wide">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Featured products"
            lines={["Specified, stocked", "and supported."]}
            lede={`${productCount} products across ${productGroups.length} catalogues — cameras and recorders through to barriers, EPABX, safes, software and storage.`}
            className="max-w-2xl"
          />

          <div className="flex shrink-0 items-center gap-3">
            <CarouselButton
              label="Previous products"
              disabled={!canPrev}
              onClick={() => embla?.scrollPrev()}
            >
              <ArrowLeft className="size-4" aria-hidden />
            </CarouselButton>
            <CarouselButton
              label="Next products"
              disabled={!canNext}
              onClick={() => embla?.scrollNext()}
            >
              <ArrowRight className="size-4" aria-hidden />
            </CarouselButton>
          </div>
        </div>

        <h2 id="products-heading" className="sr-only">
          Featured products
        </h2>
      </Container>

      {/* Full-bleed rail: cards run off the right edge to imply more beyond. */}
      <Reveal className="mt-16">
        <div
          ref={emblaRef}
          className="overflow-hidden px-6 sm:px-8 lg:px-[max(3rem,calc((100vw-104rem)/2+3rem))]"
        >
          <div className="flex gap-4">
            {featuredProducts.map((product) => (
              <article
                key={product.slug}
                className="min-w-0 shrink-0 basis-[78%] sm:basis-[46%] lg:basis-[30%] xl:basis-[23.5%]"
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-paper transition-[border-color,box-shadow,transform] duration-700 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-transparent hover:shadow-[var(--shadow-lifted)]"
                >
                  <div className="relative aspect-[3/2] overflow-hidden bg-paper-tint">
                    {product.image && (
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 78vw, (max-width: 1024px) 46vw, 24vw"
                        className="object-contain p-5 transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
                      />
                    )}

                    <span className="type-eyebrow absolute left-4 top-4 rounded-full bg-paper/85 px-3 py-1.5 text-[0.5625rem] text-ink-600 backdrop-blur-sm">
                      {categoryLabel(product)}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col border-t border-line p-6">
                    <h3 className="font-display text-[1.375rem] font-light leading-tight text-ink">
                      {product.name}
                    </h3>
                    <p className="mt-2 flex-1 text-[0.8125rem] leading-relaxed text-ink-400">
                      {product.group}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-[0.75rem] font-medium tracking-[0.02em] text-ink-600 transition-colors duration-500 group-hover:text-gold-deep">
                      View product
                      <ArrowUpRight
                        className="size-3.5 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden
                      />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </Reveal>

      <Container size="wide">
        <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          {/* Scrub progress rail doubles as the drag affordance */}
          <div className="h-px w-full max-w-sm bg-line" aria-hidden>
            <div
              className="h-px bg-gold transition-[width] duration-150 ease-linear"
              style={{ width: `${Math.max(12, progress * 100)}%` }}
            />
          </div>

          <ButtonLink href="/products" variant="primary">
            Explore All Products
            <ArrowUpRight
              className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

function CarouselButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "inline-flex size-12 items-center justify-center rounded-full border transition-all duration-500 ease-[var(--ease-out-expo)]",
        disabled
          ? "cursor-not-allowed border-line text-ink-300"
          : "border-line-strong text-ink hover:border-ink hover:bg-ink hover:text-white",
      )}
    >
      {children}
    </button>
  );
}
