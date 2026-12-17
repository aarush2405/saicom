"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MessageCircle, Phone, Search } from "lucide-react";
import { productGroups, products, servicePlans, shelfPhoto, shelves } from "@/content/catalogue";
import Image from "next/image";
import { contact } from "@/content/site";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { LinkList } from "@/components/ui/link-list";
import { searchCatalogue, type SearchResult } from "@/lib/search";
import { cn } from "@/lib/utils";
import { PageHero } from "@/components/layout/page-hero";
import { ProductGrid } from "./product-card";
import { Shelf } from "./shelf";
import { ShopDisplay } from "./shop-display";

const MAX_QUERY = 60;

/** The whole products page: display and search, then a shelf per department. */
export function Catalogue() {
  const [query, setQuery] = useState("");
  const [current, setCurrent] = useState("");
  const barRef = useRef<HTMLUListElement>(null);
  const searching = query.trim().length > 0;
  const result = useMemo(() => searchCatalogue(query), [query]);

  /* The search lives in the address, so Back returns to the same results. */
  useEffect(() => {
    const saved = new URLSearchParams(window.location.search).get("q");
    if (saved) setQuery(saved.slice(0, MAX_QUERY));
  }, []);
  const search = (text: string) => {
    setQuery(text);
    const url = new URL(window.location.href);
    if (text.trim()) url.searchParams.set("q", text);
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
  };

  /* Mark the shelf being looked at, and keep its name in view on phones. */
  useEffect(() => {
    if (searching) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setCurrent(entry.target.id)),
      { rootMargin: "-30% 0px -65% 0px" },
    );
    shelves.forEach(({ slug }) => {
      const el = document.getElementById(slug);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [searching]);
  useEffect(() => {
    const bar = barRef.current;
    const link = bar?.querySelector<HTMLElement>(`[href="#${current}"]`);
    if (bar && link) bar.scrollTo({ left: link.offsetLeft - 20 });
  }, [current]);

  return (
    <>
      <PageHero
        title="Cameras, fire alarms, locks, gates and office equipment"
        crumb="Products"
        lede={`${products.length - servicePlans.length} products, plus maintenance and rentals, supplied from Mumbai. We also install and maintain the security, fire and telecom systems.`}
        aside={
          <div className={cn(searching && "max-lg:hidden")}>
            <Departments />
            <div className="max-md:hidden">
              <ShopDisplay />
            </div>
          </div>
        }
        wideAside
        shortOnPhone
      >
        <label htmlFor="catalogue-search" className="font-medium max-md:sr-only">
          Search the catalogue
        </label>
        <div className="relative mt-2 max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ink-3" strokeWidth={1.5} aria-hidden />
          <input
            id="catalogue-search"
            type="search"
            value={query}
            maxLength={MAX_QUERY}
            autoComplete="off"
            onChange={(event) => search(event.target.value)}
            placeholder="Dome camera, boom barrier, IP phone"
            className="h-13 w-full rounded-control border border-transparent bg-paper pl-12 pr-4 text-base text-ink placeholder:text-ink-3"
          />
        </div>
        <p role="status" className={cn("mt-3 min-h-6 text-white/80", !searching && "max-md:hidden")}>
          {searching && summary(result)}
        </p>
      </PageHero>

      {searching ? (
        <Container className="min-h-96 py-12">
          {result.products.length > 0 ? (
            <ProductGrid products={result.products} />
          ) : (
            <NoResults result={result} onPick={() => search("")} />
          )}
        </Container>
      ) : (
        <>
          <nav aria-label="Departments" className="sticky top-14 z-30 md:top-16 lg:top-18 border-b bg-paper">
            <Container className="max-sm:px-0">
              <ul ref={barRef} className="shelf relative flex gap-6 overflow-x-auto max-sm:px-5 lg:justify-between lg:gap-4">
                {shelves.map(({ slug, short }) => (
                  <li key={slug} className="shrink-0">
                    <a
                      href={`#${slug}`}
                      aria-current={current === slug ? "true" : undefined}
                      className={cn(
                        "flex min-h-13 items-center border-b-2 text-[0.9375rem] font-medium transition-colors hover:text-navy",
                        current === slug ? "border-red text-navy" : "border-transparent text-ink-2",
                      )}
                    >
                      {short}
                    </a>
                  </li>
                ))}
              </ul>
            </Container>
          </nav>
          <Container className="pb-14 lg:pb-20">
            {shelves.map((shelf) => (
              <Shelf key={shelf.slug} shelf={shelf} />
            ))}
          </Container>
          <section className="bg-mist py-14 lg:py-20">
            <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 className="text-section leading-tight tracking-[-0.015em]">Maintenance and rentals</h2>
                <p className="mb-6 mt-2 text-ink-2">For equipment you already have, or only need for a while.</p>
                <LinkList items={servicePlans.map((p) => ({ href: `/products/${p.slug}`, title: p.name }))} />
              </div>
              <div>
                <h2 className="text-section leading-tight tracking-[-0.015em]">By catalogue group</h2>
                <p className="mb-6 mt-2 text-ink-2">The same products, listed by type.</p>
                <LinkList items={productGroups.filter((g) => g.title !== "Services").map((g) => ({ href: `/products/${g.slug}`, title: `${g.shortTitle} (${g.count})` }))} />
              </div>
            </Container>
          </section>
        </>
      )}
    </>
  );
}

/** Phones: the departments as tiles, in place of the shop display. */
function Departments() {
  return (
    <ul className="grid grid-cols-3 gap-2 md:hidden">
      {shelves.map(({ slug, short, products: [first] }) => {
        const photo = shelfPhoto(first.slug);
        return (
          <li key={slug}>
            <a href={`#${slug}`} className="flex h-full flex-col rounded-control bg-mist-2 p-2 text-center text-ink active:bg-white">
              <span className="flex h-16 items-center justify-center">
                {photo && (
                  <Image src={photo.src} alt="" width={photo.width} height={photo.height} className="max-h-full w-auto max-w-[80%] object-contain mix-blend-multiply" />
                )}
              </span>
              <span className="mt-2 flex flex-1 items-center justify-center text-sm font-medium leading-tight">{short}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

function summary({ products: found, brand, instead }: SearchResult) {
  if (!found.length)
    return brand ? `We supply ${brand.name}. Products are listed by type, not by brand.` : "Nothing matches that word.";
  const count = `${found.length} ${found.length === 1 ? "product" : "products"}`;
  return [
    instead ? `${count} for “${instead}”` : `${count} found`,
    brand && `Ask us which ${brand.name} models fit.`,
  ]
    .filter(Boolean)
    .join(". ");
}

/** A way on from a search that finds nothing, or only a brand name. */
function NoResults({ result: { brand }, onPick }: { result: SearchResult; onPick: () => void }) {
  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 className="text-section leading-tight tracking-[-0.015em]">
          {brand ? `Ask us about ${brand.name}` : "We may still have it"}
        </h2>
        <p className="mt-3 max-w-xl text-ink-2">
          {brand
            ? "Tell us what it is for and how many you need, and we will suggest models."
            : "Not everything we can supply is listed. Tell us what you are looking for."}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href={brand ? `/contact?brand=${brand.slug}#enquiry` : "/contact#enquiry"}>
            {brand ? "Ask for a quote" : "Write to us"}
          </ButtonLink>
          <ButtonLink href={contact.whatsappHref} variant="outline">
            <MessageCircle className="size-5" strokeWidth={1.5} aria-hidden />
            WhatsApp
          </ButtonLink>
          <ButtonLink href={contact.phoneHref} variant="outline" className="tabular-nums">
            <Phone className="size-5" strokeWidth={1.5} aria-hidden />
            {contact.phone}
          </ButtonLink>
        </div>
      </div>
      <div>
        <h2 className="text-xl leading-tight">Or look along a shelf</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {shelves.map(({ slug, short }) => (
            <li key={slug}>
              <a
                href={`#${slug}`}
                onClick={(event) => {
                  event.preventDefault();
                  onPick();
                  requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(slug)?.scrollIntoView()));
                }}
                className="inline-flex min-h-11 items-center rounded-control border px-4 font-medium transition-colors hover:border-navy hover:text-navy"
              >
                {short}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
