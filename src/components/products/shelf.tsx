"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ImageOff } from "lucide-react";
import { shelfPhoto, type shelves } from "@/content/catalogue";
import { getSolution } from "@/content/solutions";
import { buttonStyles, ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import "./products.css";

const FIRST = 6;

/** One department: what it is for, then its products on a shelf. */
export function Shelf({ shelf }: { shelf: (typeof shelves)[number] }) {
  const [open, setOpen] = useState(false);
  const { slug, title, line, products } = shelf;
  const system = shelf.system ? getSolution(shelf.system) : undefined;
  const more = products.length > FIRST;
  return (
    <section id={slug} aria-labelledby={`${slug}-title`} className="scroll-mt-28 pt-10 md:scroll-mt-36 md:pt-12 lg:pt-16">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <div className="max-w-2xl">
          <h2 id={`${slug}-title`} className="text-section leading-tight tracking-[-0.015em]">
            {title}
          </h2>
          <p className="mt-1 text-ink-2 md:mt-2 md:text-lg">{line}</p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-3 max-md:hidden">
          {more && (
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className={cn(buttonStyles({ variant: "outline" }), "max-sm:hidden")}
            >
              {open ? "Show fewer" : `See all ${products.length}`}
            </button>
          )}
          {!shelf.only && <ButtonLink variant="outline" href={`/contact?department=${slug}#enquiry`}>Ask for a quote</ButtonLink>}
        </div>
      </div>

      <ul
        tabIndex={-1}
        className="shelf mt-4 flex md:mt-6 snap-x scroll-px-5 overflow-x-auto max-sm:-mx-5 max-sm:px-5 sm:grid sm:grid-cols-3 sm:gap-y-8 sm:overflow-visible lg:grid-cols-6"
      >
        {products.map((product, index) => {
          const photo = shelfPhoto(product.slug);
          return (
            <li
              key={product.slug}
              className={cn("shelf-item w-[42vw] shrink-0 snap-start sm:w-auto", index >= FIRST && (open ? "fade-in" : "sm:hidden"))}
            >
              <Link href={`/products/${product.slug}`} className="group flex h-full flex-col">
                <span className="flex h-40 items-end justify-center border-b-8 border-navy bg-mist-2 px-3 pt-4 sm:h-48">
                  {photo && (
                    <Image src={photo.src} alt="" width={photo.width} height={photo.height} className="max-h-[86%] w-auto max-w-[88%] object-contain object-bottom" />
                  )}
                  {!photo && <ImageOff className="mb-12 size-8 text-ink-3" strokeWidth={1.25} aria-hidden />}
                </span>
                <span className="block min-h-16 py-3 pr-4 text-[0.9375rem] font-medium leading-snug group-hover:text-navy group-hover:underline group-hover:underline-offset-4">
                  {product.name}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      {!shelf.only && <p className="md:hidden">
        <Link href={`/contact?department=${slug}#enquiry`} className="link inline-flex min-h-11 items-center">
          Ask for a quote
        </Link>
      </p>}
      {system && (
        <p className="md:mt-2">
          <Link href={`/solutions/${system.slug}`} className="link group inline-flex min-h-11 items-center gap-2">
            We install these too: {system.title}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden />
          </Link>
        </p>
      )}
    </section>
  );
}
