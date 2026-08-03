import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  categoryCount,
  productCount,
  productGroups,
  productsWithImages,
} from "@/content/catalogue";
import { site } from "@/content/site";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { TextReveal } from "@/components/motion/text-reveal";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ProductCard } from "@/components/products/product-card";

export const metadata: Metadata = {
  title: "Products",
  description: `Browse ${productCount} security, surveillance, telecom, automation and IT products across ${productGroups.length} catalogues — supplied, installed and supported by Saicom Technologies.`,
  alternates: { canonical: "/products" },
};

/**
 * Catalogue index. Every group is rendered on one page with an anchored rail,
 * which suits ~137 products; once the portal gains filters and search (PRD §8)
 * the groups move to their own routes and this becomes the landing page.
 */
export default function ProductsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Products",
    url: `${site.url}/products`,
    numberOfItems: productCount,
    hasPart: productGroups.map((group) => ({
      "@type": "CollectionPage",
      name: group.title,
      url: `${site.url}/products/${group.slug}`,
    })),
  };

  return (
    <>
      {/* ------------------------------- Hero ------------------------------- */}
      <section className="relative overflow-hidden bg-ink pb-20 pt-36 text-white lg:pb-28 lg:pt-48">
        <div
          aria-hidden
          className="grain pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 55% at 18% 100%, rgba(198,161,91,0.26), transparent 62%), radial-gradient(45% 40% at 88% 0%, rgba(120,140,175,0.18), transparent 68%)",
          }}
        />

        <Container size="wide" className="relative">
          <Reveal className="flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-gold" />
            <span className="type-eyebrow text-gold-bright">Catalogue</span>
          </Reveal>

          <TextReveal
            as="h1"
            immediate
            delay={0.15}
            lines={["Everything we", "supply and stand behind."]}
            className="type-display mt-7 max-w-5xl text-[length:var(--text-display-lg)] text-white"
          />

          <Reveal delay={0.3}>
            <p className="type-lede mt-8 max-w-xl text-white/60">
              The full Saicom range — from a single dome camera to a commissioned
              fire, access and network stack. Every line is supplied, installed and
              maintained by our own engineers.
            </p>
          </Reveal>

          <Reveal delay={0.4}>
            <dl className="mt-14 flex flex-wrap gap-x-14 gap-y-8 border-t border-line-invert pt-8">
              {[
                { term: "Products", detail: String(productCount) },
                { term: "Categories", detail: String(categoryCount) },
                { term: "Catalogues", detail: String(productGroups.length) },
                { term: "Brand partners", detail: "28" },
              ].map((item) => (
                <div key={item.term}>
                  <dt className="type-eyebrow text-white/35">{item.term}</dt>
                  <dd className="nums-tabular mt-2 font-display text-3xl font-light text-white">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </section>

      {/* ------------------------- Group jump rail -------------------------- */}
      <nav
        aria-label="Product groups"
        className="sticky top-16 z-30 border-b border-line bg-white/85 backdrop-blur-xl"
      >
        <Container size="wide">
          <ul className="scrollbar-none -mx-1 flex gap-1 overflow-x-auto py-3 mask-edges-sm">
            {productGroups.map((group) => (
              <li key={group.slug}>
                <a
                  href={`#${group.slug}`}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-[0.8125rem] font-medium text-ink-600 transition-colors duration-300 hover:bg-paper-tint hover:text-ink"
                >
                  {group.shortTitle}
                  <span className="nums-tabular text-[0.6875rem] text-ink-300">
                    {group.count}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      {/* ----------------------------- Catalogue ---------------------------- */}
      {productGroups.map((group, groupIndex) => (
        <section
          key={group.slug}
          id={group.slug}
          className={
            groupIndex % 2 === 0
              ? "scroll-mt-32 bg-paper py-20 lg:py-28"
              : "scroll-mt-32 bg-paper-tint py-20 lg:py-28"
          }
          aria-labelledby={`${group.slug}-heading`}
        >
          <Container size="wide">
            <div className="flex flex-col gap-6 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <Reveal className="flex items-center gap-3">
                  <span aria-hidden className="h-px w-8 bg-gold" />
                  <span className="type-eyebrow text-gold-deep">
                    {String(groupIndex + 1).padStart(2, "0")} · {group.count} products
                  </span>
                </Reveal>
                <TextReveal
                  as="h2"
                  lines={[group.shortTitle]}
                  delay={0.06}
                  className="type-display mt-5 text-[length:var(--text-display-sm)] text-ink"
                />
              </div>

              <Reveal delay={0.12}>
                <p className="max-w-md text-[0.875rem] leading-relaxed text-ink-400">
                  {group.categories.map((c) => c.title).join(" · ")}
                </p>
              </Reveal>
            </div>

            {group.categories.map((category) => (
              <div key={category.title} className="mt-14 first:mt-12">
                <h3 className="type-eyebrow text-ink-300">
                  {category.title}
                  <span className="ml-2 text-ink-300/60">{category.products.length}</span>
                </h3>

                <RevealGroup
                  step={0.04}
                  className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4"
                >
                  {category.products.map((product, index) => (
                    <RevealItem key={product.slug}>
                      <ProductCard
                        product={product}
                        priority={groupIndex === 0 && index < 4}
                      />
                    </RevealItem>
                  ))}
                </RevealGroup>
              </div>
            ))}
          </Container>
        </section>
      ))}

      {/* -------------------------------- CTA ------------------------------- */}
      <section className="relative overflow-hidden bg-ink py-[clamp(6rem,12vw,10rem)] text-white">
        <div
          aria-hidden
          className="grain pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 55% at 50% 110%, rgba(198,161,91,0.26), transparent 62%)",
          }}
        />
        <Container size="narrow" className="relative text-center">
          <TextReveal
            as="h2"
            lines={["Not sure which of the", `${productsWithImages.length} you need?`]}
            className="type-display text-[length:var(--text-display-md)] text-white"
          />
          <Reveal delay={0.2}>
            <p className="type-lede mx-auto mt-7 max-w-lg text-white/55">
              Tell us the site and the risk. We will specify the shortlist, and say
              plainly where you can spend less.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/contact" variant="gold" size="lg">
                Request Quote
                <ArrowUpRight className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </ButtonLink>
              <Link
                href="/solutions"
                className="inline-flex h-14 items-center rounded-full border border-white/25 px-9 text-[0.9375rem] font-medium text-white transition-colors duration-500 hover:border-white hover:bg-white hover:text-ink"
              >
                Browse by solution
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
