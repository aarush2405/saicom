import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { pageDescription, productTitle } from "@/lib/page-title";
import { MessageCircle } from "lucide-react";
import {
  categoryLabel,
  getProduct,
  productGroups,
  products,
  type Product,
  type ProductGroup,
} from "@/content/catalogue";
import { contact, site } from "@/content/site";
import { getService } from "@/content/services";
import { solutions } from "@/content/solutions";
import { PageHero } from "@/components/layout/page-hero";
import { ProductGrid } from "@/components/products/product-card";
import { PlanSymbol } from "@/components/solutions/solution-icon";
import { ButtonLink } from "@/components/ui/button";
import { LinkList } from "@/components/ui/link-list";
import { Section } from "@/components/ui/section";

/**
 * One route serves both shapes of `/products/<slug>`: a catalogue group or a
 * single product. Groups are checked first; their slugs are curated and do not
 * collide with product slugs. Any other slug is a 404 without rendering.
 */
export const dynamicParams = false;

const groupBySlug = new Map(productGroups.map((group) => [group.slug, group]));

export function generateStaticParams() {
  return [...productGroups, ...products].map(({ slug }) => ({ slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const alternates = { canonical: `/products/${slug}` };
  const group = groupBySlug.get(slug);
  if (group) {
    return {
      title: productTitle(group.shortTitle),
      description: pageDescription(
        `${group.count} products supplied and supported by ${site.name}, Mumbai.`,
        `Includes ${group.products.slice(0, 2).map((p) => p.name).join(" and ")}.`,
        "Ask for a quote.",
      ),
      alternates,
    };
  }
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: productTitle(product.name),
    description: pageDescription(
      product.about ?? `${product.name}, supplied by ${site.name}, Mumbai.`,
      ...(product.maker ? [`${product.maker} ${product.models?.map((m) => m.replace(/ \(.*/, "")).join(", ")}.`] : []),
      `Ask ${site.name}, Mumbai, for a quote.`,
    ),
    alternates,
    openGraph: product.image
      ? { type: "website", locale: "en_IN", siteName: site.name, images: [{ url: product.image, width: 600, height: 400, alt: product.name }] }
      : undefined,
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

const trail = [{ label: "Products", href: "/products" }];
const anchor = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function GroupView({ group }: { group: ProductGroup }) {
  const several = group.categories.length > 1;
  return (
    <>
      <PageHero title={group.shortTitle} lede={`${group.count} products`} trail={trail}>
        {several && (
          <ul className="flex flex-wrap gap-2">
            {group.categories.map((category) => (
              <li key={category.title}>
                <a
                  href={`#${anchor(category.title)}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-control border bg-paper px-3 text-ink text-[0.9375rem] leading-snug transition-colors hover:border-navy"
                >
                  {category.title}
                  <span className="font-mono text-[0.8125rem] text-ink-3">{category.products.length}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </PageHero>
      {group.categories.map((category, index) => (
        <Section
          key={category.title}
          id={anchor(category.title)}
          tone={index % 2 ? "mist" : "paper"}
          title={several ? category.title : undefined}
        >
          <ProductGrid products={category.products} />
        </Section>
      ))}
    </>
  );
}

const ASK_PRODUCT = [
  "Where it will be used, and how many you need",
  "Any make and model already installed that it has to work with",
  "Whether you want supply only, or installation as well",
  "When you need it",
];
const ASK_SERVICE: Record<string, string[]> = {
  amc: [
    "Which systems you have, and roughly how many devices",
    "Makes and models, if you know them",
    "How old the equipment is, and whether it is under warranty",
    "What has gone wrong with it recently",
  ],
  rentals: [
    "What you need, and how many",
    "Where it will be used",
    "When you need it, and for how long",
  ],
};

function ProductView({ product }: { product: Product }) {
  const label = categoryLabel(product);
  const service = product.group === "Services" ? getService(product.slug === "systems-on-rent" ? "rentals" : "amc") : undefined;
  const group = productGroups.find((g) => g.title === product.group);
  const solution = solutions.find((s) => s.catalogueCategories.includes(product.category));
  const related = products.filter((p) => p !== product && p.category === product.category).slice(0, 4);
  const whatsapp = `${contact.whatsappHref}?text=${encodeURIComponent(`Hello Saicom, I would like details on: ${product.name}`)}`;

  return (
    <>
      <PageHero
        title={product.name}
        lede={product.about ?? label}
        trail={[...trail, ...(group ? [{ label: group.shortTitle, href: `/products/${group.slug}` }] : [])]}
        aside={
          product.image && (
            <div className="overflow-hidden rounded-card border bg-paper">
              <Image
                src={product.image}
                alt={product.name}
                width={600}
                height={400}
                priority
                className="aspect-3/2 w-full object-contain p-6"
              />
            </div>
          )
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink variant="invert" href={`/contact?product=${product.slug}#enquiry`}>Ask for a quote</ButtonLink>
          <ButtonLink href={whatsapp} variant="outline-invert">
            <MessageCircle className="size-5" strokeWidth={1.5} aria-hidden />
            Ask on WhatsApp
          </ButtonLink>
        </div>
      </PageHero>

      {product.facts && product.models && (
        <Section>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="text-section leading-tight tracking-[-0.015em]">{product.models.length > 1 ? "Models" : "Model"}</h2>
              <p className="mt-3 text-ink-2">Made by {product.maker}.</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {product.models.map((model) => (
                  <li key={model} className="rounded-control border bg-mist px-3 py-2 font-mono text-[0.9375rem]">
                    {model}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-7">
              <h2 className="text-section leading-tight tracking-[-0.015em]">Specification</h2>
              <dl className="mt-4 border-t">
                {product.facts.map(([term, value]) => (
                  <div key={term} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 border-b py-3">
                    <dt className="text-ink-2">{term}</dt>
                    <dd className="font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-[0.9375rem] text-ink-2">
                From the maker&rsquo;s published figures. Makers change models, so we confirm what is available with your quote.
              </p>
            </div>
          </div>
        </Section>
      )}

      <Section tone={product.facts ? "mist" : undefined}>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="text-section leading-tight tracking-[-0.015em]">What to tell us</h2>
            <p className="mt-3 text-ink-2">
              {service
                ? "We quote for each site. These answers get you a quote sooner."
                : product.facts
                  ? "These answers let us check that it suits your building, or suggest another."
                  : "Models vary, so ask for the specification with your quote. These answers let us suggest the right one."}
            </p>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-ink-2 marker:text-ink-3">
              {(service ? ASK_SERVICE[service.slug] : ASK_PRODUCT).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          {service && (
            <div className="lg:col-span-5">
              <h2 className="text-xl leading-tight">What is included</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-2 marker:text-ink-3">
                {service.inclusions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="mt-6">
                <LinkList items={[{ href: `/services/${service.slug}`, title: service.title, note: "How it works, and common questions" }]} />
              </div>
            </div>
          )}
          {solution && (
            <div className="lg:col-span-5">
              <h2 className="text-xl leading-tight">Part of</h2>
              <div className="mt-4">
                <LinkList
                  items={[
                    {
                      href: `/solutions/${solution.slug}`,
                      title: solution.title,
                      note: "How the whole system fits together",
                      lead: <PlanSymbol number={solutions.indexOf(solution) + 1} icon={solution.icon} />,
                    },
                  ]}
                />
              </div>
            </div>
          )}
        </div>
      </Section>

      {related.length > 0 && (
        <Section
          tone={product.facts ? "paper" : "mist"}
          title={`More in ${label}`}
          action={
            group && (
              <ButtonLink href={`/products/${group.slug}`} variant="outline">
                All {group.shortTitle}
              </ButtonLink>
            )
          }
        >
          <ProductGrid products={related} />
        </Section>
      )}
    </>
  );
}
