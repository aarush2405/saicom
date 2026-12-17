import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PlanDrawing } from "@/components/plan/plan-drawing";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

type Crumb = { label: string; href: string };

export function PageHero({
  title,
  crumb = title,
  lede,
  trail = [],
  lead,
  aside,
  wideAside,
  plan,
  shortOnPhone,
  children,
}: {
  title: string;
  /** Shorter name for the breadcrumb. */
  crumb?: string;
  lede?: string;
  /** Ancestors between Home and this page. */
  trail?: Crumb[];
  /** Plan symbol or icon shown above the title. */
  lead?: React.ReactNode;
  /** Beside the title. */
  aside?: React.ReactNode;
  /** Give the aside half the width. */
  wideAside?: boolean;
  /** Systems to draw on the sample plan beside the title, on wide screens. */
  plan?: number[];
  /** Leave the introduction out on phones, where a tool comes first. */
  shortOnPhone?: boolean;
  children?: React.ReactNode;
}) {
  const crumbs = [{ label: "Home", href: "/" }, ...trail];
  const parent = crumbs[crumbs.length - 1];
  return (
    <section className="on-navy overflow-hidden bg-navy-deep text-white">
      <Container className="pb-8 pt-2 md:pb-12 md:pt-6 lg:pb-16">
        <Link href={parent.href} className="-ml-1.5 inline-flex min-h-11 items-center gap-1 text-[0.9375rem] text-white/80 md:hidden">
          <ChevronLeft className="size-5" strokeWidth={1.5} aria-hidden />
          {parent.label}
        </Link>
        <nav aria-label="Breadcrumb" className="max-md:hidden">
          <ol className="flex flex-wrap items-center gap-x-1 text-sm text-white/75">
            {crumbs.map((crumb) => (
              <li key={crumb.href} className="flex items-center gap-1">
                <Link
                  href={crumb.href}
                  className="inline-flex min-h-11 items-center underline-offset-4 hover:text-white hover:underline"
                >
                  {crumb.label}
                </Link>
                <ChevronRight className="size-4 text-white/50" strokeWidth={1.5} aria-hidden />
              </li>
            ))}
            <li aria-current="page" className="py-2.5 text-white">
              {crumb}
            </li>
          </ol>
        </nav>
        <div className="mt-2 grid gap-8 md:mt-6 md:gap-10 lg:mt-10 lg:grid-cols-12 lg:items-center">
          <div className={wideAside ? "lg:col-span-6" : "lg:col-span-7"}>
            {lead && <div className="mb-4 md:mb-5">{lead}</div>}
            <h1 className="text-page leading-[1.1] tracking-[-0.02em]">{title}</h1>
            {lede && <p className={cn("mt-3 max-w-2xl leading-relaxed text-white/80 md:mt-5 md:text-lg", shortOnPhone && "max-md:hidden")}>{lede}</p>}
            {children && <div className="mt-6 md:mt-8">{children}</div>}
          </div>
          {aside ? (
            <div className={wideAside ? "lg:col-span-6" : "lg:col-span-5"}>{aside}</div>
          ) : plan ? (
            <div className="hidden lg:col-span-5 lg:block">
              <PlanDrawing lit={plan} className="w-full" />
            </div>
          ) : null}
        </div>
      </Container>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            ...crumbs.map((crumb, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: crumb.label,
              item: `${site.url}${crumb.href === "/" ? "" : crumb.href}`,
            })),
            { "@type": "ListItem", position: crumbs.length + 1, name: crumb },
          ],
        }}
      />
    </section>
  );
}
