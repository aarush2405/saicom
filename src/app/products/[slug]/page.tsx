import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MessageCircle, Wrench } from "lucide-react";
import {
  categoryLabel,
  getProduct,
  productGroups,
  products,
  type Product,
  type ProductGroup,
} from "@/content/catalogue";
import { contact, site } from "@/content/site";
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
      title: group.shortTitle,
      description: `${group.count} products supplied by ${site.name}: ${group.categories.map((c) => c.title).join(", ")}.`,
      alternates,
    };
  }
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: `${product.name} (${categoryLabel(product)}), supplied by ${site.name}, Mumbai. Call ${contact.phone} for models and a quote.`,
    alternates,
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

function ProductView({ product }: { product: Product }) {
  const label = categoryLabel(product);
  const group = productGroups.find((g) => g.title === product.group);
  const solution = solutions.find((s) => s.catalogueCategories.includes(product.category));
  const related = products.filter((p) => p !== product && p.category === product.category).slice(0, 4);
  const whatsapp = `${contact.whatsappHref}?text=${encodeURIComponent(`Hello Saicom, I would like details on: ${product.name}`)}`;

  return (
    <>
      <PageHero
        title={product.name}
        lede={label}
        trail={[...trail, ...(group ? [{ label: group.shortTitle, href: `/products/${group.slug}` }] : [])]}
        aside={
          <div className="overflow-hidden rounded-card border bg-paper">
            {product.image ? (
              <Image
                src={product.image}
                alt={product.name}
                width={600}
                height={400}
                priority
                className="aspect-3/2 w-full object-contain p-6"
              />
            ) : (
              <div className="flex aspect-3/2 items-center justify-center text-ink-3">
                <Wrench className="size-12" strokeWidth={1} aria-hidden />
              </div>
            )}
          </div>
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink variant="invert" href={`/contact?product=${product.slug}`}>Ask for a quote</ButtonLink>
          <ButtonLink href={whatsapp} variant="outline-invert">
            <MessageCircle className="size-5" strokeWidth={1.5} aria-hidden />
            Ask on WhatsApp
          </ButtonLink>
        </div>
      </PageHero>

      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="text-section leading-tight tracking-[-0.015em]">What to tell us</h2>
            <p className="mt-3 text-ink-2">
              Models vary, so ask for the specification with your quote. These answers let us suggest the
              right one.
            </p>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-ink-2 marker:text-ink-3">
              <li>Where it will be used, and how many you need</li>
              <li>Any make and model already installed that it has to work with</li>
              <li>Whether you want supply only, or installation as well</li>
              <li>When you need it</li>
            </ul>
          </div>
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
          tone="mist"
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
