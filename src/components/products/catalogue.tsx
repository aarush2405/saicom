"use client";

import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import { productGroups, products, servicePlans, shelves } from "@/content/catalogue";
import { Container } from "@/components/ui/container";
import { LinkList } from "@/components/ui/link-list";
import { cn } from "@/lib/utils";
import { PageHero } from "@/components/layout/page-hero";
import { ProductGrid } from "./product-card";
import { Shelf } from "./shelf";
import { ShopDisplay } from "./shop-display";

/** The whole products page: display and search, then a shelf per department. */
export function Catalogue() {
  const [query, setQuery] = useState("");
  const [current, setCurrent] = useState("");
  const barRef = useRef<HTMLUListElement>(null);
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const searching = words.length > 0;
  const results = searching
    ? products.filter((p) => {
        const text = `${p.name} ${p.category} ${p.group}`.toLowerCase();
        return words.every((word) => text.includes(word));
      })
    : [];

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
            <ShopDisplay />
          </div>
        }
        wideAside
      >
        <label htmlFor="catalogue-search" className="font-medium">
          Search the catalogue
        </label>
        <div className="relative mt-2 max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ink-3" strokeWidth={1.5} aria-hidden />
          <input
            id="catalogue-search"
            type="search"
            value={query}
            maxLength={60}
            autoComplete="off"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Dome camera, boom barrier, IP phone"
            className="h-13 w-full rounded-control border border-transparent bg-paper pl-12 pr-4 text-base text-ink placeholder:text-ink-3"
          />
        </div>
        <p role="status" className="mt-3 min-h-6 text-white/80">
          {searching &&
            (results.length
              ? `${results.length} ${results.length === 1 ? "product" : "products"} found`
              : "Nothing matches. Try a shorter word, or ask us for it by phone.")}
        </p>
      </PageHero>

      {searching ? (
        <Container className="min-h-96 py-12">
          <ProductGrid products={results} />
        </Container>
      ) : (
        <>
          <nav aria-label="Departments" className="sticky top-18 z-30 border-b bg-paper">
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
