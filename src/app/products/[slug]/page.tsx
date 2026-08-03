import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, FileText, MessageCircle, Phone } from "lucide-react";
import {
  categoryLabel,
  getProduct,
  productGroups,
  products,
  type Product,
  type ProductGroup,
} from "@/content/catalogue";
import { contact, site } from "@/content/site";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { TextReveal } from "@/components/motion/text-reveal";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ProductCard } from "@/components/products/product-card";

/**
 * One dynamic route serves both shapes of `/products/<slug>`:
 * a catalogue group (`/products/security-systems`) or an individual product
 * (`/products/dome-camera`). Groups are checked first — their slugs are curated
 * and cannot collide with a product slug.
 */

const groupBySlug = new Map(productGroups.map((group) => [group.slug, group]));

export function generateStaticParams() {
  return [
    ...productGroups.map((group) => ({ slug: group.slug })),
    ...products.map((product) => ({ slug: product.slug })),
  ];
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;

  const group = groupBySlug.get(slug);
  if (group) {
    return {
      title: group.shortTitle,
      description: `${group.count} ${group.shortTitle.toLowerCase()} products supplied, installed and maintained by ${site.name}: ${group.categories
        .map((c) => c.title)
        .join(", ")}.`,
      alternates: { canonical: `/products/${group.slug}` },
    };
  }

  const product = getProduct(slug);
  if (!product) return {};

  return {
    title: product.name,
    description: `${product.name} — ${categoryLabel(product)}. Supplied, installed and maintained across India by ${site.name}. Request a quote or speak to a sales engineer.`,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: product.image ? { images: [{ url: product.image }] } : undefined,
  };
}

export default async function ProductOrGroupPage({ params }: Params) {
  const { slug } = await params;

  const group = groupBySlug.get(slug);
  if (group) return <GroupView group={group} />;

  const product = getProduct(slug);
  if (!product) notFound();

  return <ProductView product={product} />;
}

/* -------------------------------------------------------------------------- */
/* Group                                                                       */
/* -------------------------------------------------------------------------- */

function GroupView({ group }: { group: ProductGroup }) {
  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-16 pt-36 text-white lg:pb-20 lg:pt-48">
        <div
          aria-hidden
          className="grain pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 55% at 18% 100%, rgba(198,161,91,0.24), transparent 62%)",
          }}
        />
        <Container size="wide" className="relative">
          <Breadcrumb invert trail={[{ label: "Products", href: "/products" }]} current={group.shortTitle} />

          <TextReveal
            as="h1"
            immediate
            delay={0.1}
            lines={[group.shortTitle]}
            className="type-display mt-8 text-[length:var(--text-display-lg)] text-white"
          />

          <Reveal delay={0.25}>
            <p className="type-lede mt-7 max-w-2xl text-white/55">
              {group.count} products across {group.categories.length}{" "}
              {group.categories.length === 1 ? "category" : "categories"} —{" "}
              {group.categories.map((c) => c.title).join(" · ")}.
            </p>
          </Reveal>
        </Container>
      </section>

      {group.categories.map((category, index) => (
        <section
          key={category.title}
          className={index % 2 === 0 ? "bg-paper py-16 lg:py-20" : "bg-paper-tint py-16 lg:py-20"}
        >
          <Container size="wide">
            <h2 className="type-eyebrow text-gold-deep">
              {category.title}
              <span className="ml-2 text-ink-300">{category.products.length}</span>
            </h2>

            <RevealGroup
              step={0.04}
              className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4"
            >
              {category.products.map((product, i) => (
                <RevealItem key={product.slug}>
                  <ProductCard product={product} priority={index === 0 && i < 4} />
                </RevealItem>
              ))}
            </RevealGroup>
          </Container>
        </section>
      ))}

      <EnquiryBand />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Product                                                                     */
/* -------------------------------------------------------------------------- */

function ProductView({ product }: { product: Product }) {
  const group = productGroups.find((g) => g.title === product.group);
  const related = products
    .filter((p) => p.slug !== product.slug && p.category === product.category)
    .slice(0, 4);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    category: `${product.group} > ${categoryLabel(product)}`,
    image: product.image ? `${site.url}${product.image}` : undefined,
    brand: { "@type": "Organization", name: site.name },
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "INR",
      url: `${site.url}/products/${product.slug}`,
      seller: { "@type": "Organization", name: site.name },
    },
  };

  return (
    <>
      <section className="bg-paper pb-20 pt-32 lg:pt-40">
        <Container size="wide">
          <Breadcrumb
            trail={[
              { label: "Products", href: "/products" },
              ...(group ? [{ label: group.shortTitle, href: `/products/${group.slug}` }] : []),
            ]}
            current={product.name}
          />

          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Gallery. One image per product today; the frame is built to take
                a thumbnail strip once more angles are supplied. */}
            <Reveal className="lg:col-span-7">
              <figure className="relative aspect-[3/2] overflow-hidden rounded-[var(--radius-card)] border border-line bg-paper-tint">
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-contain p-10"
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
              </figure>
            </Reveal>

            <div className="lg:col-span-5">
              <Reveal className="flex items-center gap-3">
                <span aria-hidden className="h-px w-8 bg-gold" />
                <span className="type-eyebrow text-gold-deep">{categoryLabel(product)}</span>
              </Reveal>

              <TextReveal
                as="h1"
                immediate
                delay={0.1}
                lines={[product.name]}
                className="type-display mt-6 text-[length:var(--text-display-sm)] text-ink"
              />

              <Reveal delay={0.2}>
                <dl className="mt-10 divide-y divide-line border-y border-line">
                  {[
                    { term: "Catalogue group", detail: product.group },
                    { term: "Category", detail: categoryLabel(product) },
                    { term: "Supply", detail: "Sales, installation, commissioning" },
                    { term: "After sales", detail: "AMC, call-basis visits, rentals, buyback" },
                  ].map((row) => (
                    <div key={row.term} className="flex gap-6 py-4">
                      <dt className="type-eyebrow w-36 shrink-0 pt-1 text-ink-300">
                        {row.term}
                      </dt>
                      <dd className="text-[0.9375rem] leading-relaxed text-ink-600">
                        {row.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>

              {/* Specifications, downloads and datasheets (PRD §8) land here
                  once the client supplies them per product. */}
              <Reveal delay={0.3}>
                <p className="mt-6 flex items-start gap-2.5 text-[0.8125rem] leading-relaxed text-ink-400">
                  <FileText className="mt-0.5 size-4 shrink-0 text-ink-300" aria-hidden />
                  Full specifications, datasheets and manuals are available on request —
                  models and configurations vary by site requirement.
                </p>
              </Reveal>

              <Reveal delay={0.38}>
                <div className="mt-10 flex flex-wrap gap-3">
                  <ButtonLink href={`/contact?product=${product.slug}`} variant="primary" size="lg">
                    Request Quote
                    <ArrowUpRight
                      className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden
                    />
                  </ButtonLink>
                  <a
                    href={`${contact.whatsappHref}?text=${encodeURIComponent(`Hello Saicom, I would like details on: ${product.name}`)}`}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex h-14 items-center gap-2.5 rounded-full border border-line-strong px-7 text-[0.9375rem] font-medium text-ink transition-colors duration-500 hover:border-ink hover:bg-ink hover:text-white"
                  >
                    <MessageCircle className="size-4" aria-hidden />
                    WhatsApp
                  </a>
                  <a
                    href={contact.phoneHref}
                    className="group inline-flex h-14 items-center gap-2.5 rounded-full px-5 text-[0.9375rem] font-medium text-ink-400 transition-colors duration-500 hover:text-ink"
                  >
                    <Phone className="size-4" aria-hidden />
                    {contact.phone}
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="bg-paper-tint py-20 lg:py-24">
          <Container size="wide">
            <div className="flex items-end justify-between gap-6">
              <h2 className="type-eyebrow text-ink-300">More in {categoryLabel(product)}</h2>
              {group && (
                <Link
                  href={`/products/${group.slug}`}
                  className="group inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-ink-600 transition-colors hover:text-gold-deep"
                >
                  All {group.shortTitle}
                  <ArrowUpRight
                    className="size-3.5 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden
                  />
                </Link>
              )}
            </div>

            <RevealGroup
              step={0.05}
              className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4"
            >
              {related.map((item) => (
                <RevealItem key={item.slug}>
                  <ProductCard product={item} />
                </RevealItem>
              ))}
            </RevealGroup>
          </Container>
        </section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Shared                                                                      */
/* -------------------------------------------------------------------------- */

function Breadcrumb({
  trail,
  current,
  invert = false,
}: {
  trail: { label: string; href: string }[];
  current: string;
  invert?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-[0.75rem]">
        {trail.map((crumb, index) => (
          <li key={crumb.href} className="flex items-center gap-2">
            {index === 0 && (
              <ArrowLeft
                className={invert ? "size-3.5 text-white/40" : "size-3.5 text-ink-300"}
                aria-hidden
              />
            )}
            <Link
              href={crumb.href}
              className={
                invert
                  ? "text-white/50 transition-colors hover:text-white"
                  : "text-ink-400 transition-colors hover:text-ink"
              }
            >
              {crumb.label}
            </Link>
            <span aria-hidden className={invert ? "text-white/25" : "text-ink-300"}>
              /
            </span>
          </li>
        ))}
        <li className={invert ? "text-white/80" : "text-ink"} aria-current="page">
          {current}
        </li>
      </ol>
    </nav>
  );
}

function EnquiryBand() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white lg:py-24">
      <div
        aria-hidden
        className="grain pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 50% 110%, rgba(198,161,91,0.24), transparent 62%)",
        }}
      />
      <Container size="narrow" className="relative text-center">
        <TextReveal
          as="h2"
          lines={["Tell us the site.", "We will specify the shortlist."]}
          className="type-display text-[length:var(--text-display-sm)] text-white"
        />
        <Reveal delay={0.2}>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact" variant="gold" size="lg">
              Request Quote
            </ButtonLink>
            <ButtonLink href="/products" variant="outline-invert" size="lg">
              Back to catalogue
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
