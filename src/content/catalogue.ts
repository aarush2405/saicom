import generated from "./_generated.json";

/**
 * Product catalogue — 137 products across 9 groups, migrated from the client's
 * asset workbook (`saicom_product_assets.xlsx`) together with the matching
 * photography.
 *
 * Do NOT hand-edit `_generated.json`. It is produced by the asset pipeline;
 * re-run that when new assets arrive. Names come from the workbook verbatim
 * because they carry the existing site's search value.
 *
 * The workbook supplies no prose descriptions, so a product's descriptive line
 * is its category — the real value from the sheet rather than invented copy.
 */

export type Product = {
  slug: string;
  /** Product Name column. */
  name: string;
  /** Card Title column — the sub-category, used as the descriptive line. */
  category: string;
  /** Filter Group column — the top-level catalogue group. */
  group: string;
  catalogue: string;
  /** Path under /public. Null for the three service items with no photo. */
  image: string | null;
  width?: number;
  height?: number;
};

export const products = generated.products as Product[];

export const productCount = products.length;

export const productsWithImages = products.filter((p) => p.image);

/** Every product photo the client supplied is 600×400. */
export const PRODUCT_IMAGE_RATIO = "3 / 2";

/**
 * Readable URL slugs for the nine groups. The raw workbook names are kept as
 * display labels; only the URLs are tidied.
 */
const GROUP_SLUGS: Record<string, string> = {
  "Security Systems": "security-systems",
  Telecommunication: "telecommunication",
  "Work And Home Electronic Equipment's & Solutions": "work-and-home-solutions",
  "IT Product & Solution": "it-products",
  "Car Parking & Car Safety Solution": "car-parking-and-safety",
  "Electrical Products": "electrical-products",
  "Software & Apps": "software-and-apps",
  "Accessories & Consumable": "accessories-and-consumables",
  Services: "amc-and-rentals",
};

/** Shorter labels for navigation, where the workbook names are unwieldy. */
const GROUP_SHORT: Record<string, string> = {
  "Work And Home Electronic Equipment's & Solutions": "Work & Home Solutions",
  "IT Product & Solution": "IT Products & Solutions",
  "Car Parking & Car Safety Solution": "Car Parking & Safety",
  "Accessories & Consumable": "Accessories & Consumables",
  Services: "AMC & Rentals",
};

/** The workbook labels these three under the previous group's heading. */
const CATEGORY_OVERRIDES: Record<string, string> = {
  "Accessories & Consumable (labeled in HTML)": "Service Plans",
};

export const categoryLabel = (product: Product) =>
  CATEGORY_OVERRIDES[product.category] ?? product.category;

export type ProductGroup = {
  slug: string;
  /** Workbook name, kept verbatim. */
  title: string;
  /** Navigation label. */
  shortTitle: string;
  count: number;
  categories: { title: string; products: Product[] }[];
};

/** products → groups → categories, in workbook order. */
export const productGroups: ProductGroup[] = (() => {
  const byGroup = new Map<string, Product[]>();
  for (const product of products) {
    const list = byGroup.get(product.group);
    if (list) list.push(product);
    else byGroup.set(product.group, [product]);
  }

  return [...byGroup].map(([title, groupProducts]) => {
    const byCategory = new Map<string, Product[]>();
    for (const product of groupProducts) {
      const label = categoryLabel(product);
      const list = byCategory.get(label);
      if (list) list.push(product);
      else byCategory.set(label, [product]);
    }

    return {
      slug: GROUP_SLUGS[title] ?? title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      title,
      shortTitle: GROUP_SHORT[title] ?? title,
      count: groupProducts.length,
      categories: [...byCategory].map(([categoryTitle, items]) => ({
        title: categoryTitle,
        products: items,
      })),
    };
  });
})();

export const categoryCount = productGroups.reduce(
  (total, group) => total + group.categories.length,
  0,
);

const bySlug = new Map(products.map((product) => [product.slug, product]));

export const getProduct = (slug: string) => bySlug.get(slug);

/**
 * Pull real products for a solution or industry page by catalogue category
 * title. Titles that no longer match the workbook contribute nothing, so a
 * stale reference shows fewer products rather than invented ones.
 */
export function getProductsByCategories(titles: string[], limit?: number) {
  const wanted = new Set(titles.map((t) => t.toLowerCase()));
  const matched = products.filter(
    (product) =>
      wanted.has(product.category.toLowerCase()) ||
      wanted.has(categoryLabel(product).toLowerCase()),
  );
  return typeof limit === "number" ? matched.slice(0, limit) : matched;
}

/**
 * Carousel selection for the homepage. Listed by slug so the copy stays in one
 * place; anything that fails to resolve is dropped rather than rendered empty.
 * TODO(client): confirm which eight products should lead.
 */
const FEATURED_SLUGS = [
  "speed-dome-camera",
  "nvr-system-04-to-64-channel",
  "wi-fi-based-face-access-control-system-identification",
  "tripod-turnstile",
  "fire-alarm-system-addressable-type",
  "digital-ip-epabx-system",
  "video-door-phone-4inch-7inch",
  "x-ray-baggage-scanner-machine",
];

export const featuredProducts = FEATURED_SLUGS.map(getProduct).filter(
  (product): product is Product => Boolean(product),
);
