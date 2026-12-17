import type { Metadata } from "next";
import { navigation } from "@/content/site";
import { PageHero } from "@/components/layout/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { LinkList } from "@/components/ui/link-list";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <>
      <PageHero
        title="Page not found"
        lede="The link may be from our previous website. Search the catalogue, or pick a section below."
      >
        <ButtonLink href="/products" variant="invert">Search the catalogue</ButtonLink>
      </PageHero>
      <Section>
        <LinkList
          columns={2}
          items={[
            ...navigation.map((group) => ({ href: group.href, title: group.label })),
            { href: "/contact", title: "Contact" },
          ]}
        />
      </Section>
    </>
  );
}
