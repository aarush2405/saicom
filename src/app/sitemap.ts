import type { MetadataRoute } from "next";
import { site, navigation, footerNav } from "@/content/site";
import { productGroups, products } from "@/content/catalogue";
import { industries } from "@/content/industries";
import { solutions } from "@/content/solutions";
import { services } from "@/content/services";

/**
 * Derived from the navigation and content modules, so a new page appears in the
 * sitemap the moment it appears in the nav — there is no second list to forget.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set<string>(["/"]);

  for (const group of navigation) {
    paths.add(group.href);
    group.children?.forEach((child) => paths.add(child.href));
  }
  for (const column of footerNav) {
    column.links.forEach((link) => paths.add(link.href));
  }
  solutions.forEach((s) => paths.add(`/solutions/${s.slug}`));
  productGroups.forEach((g) => paths.add(`/products/${g.slug}`));
  products.forEach((p) => paths.add(`/products/${p.slug}`));
  industries.forEach((i) => paths.add(`/industries/${i.slug}`));
  services.forEach((s) => paths.add(`/services/${s.slug}`));

  paths.add("/privacy");
  paths.add("/terms");

  const now = new Date();

  return [...paths].map((path) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.split("/").length > 2 ? 0.6 : 0.8,
  }));
}
