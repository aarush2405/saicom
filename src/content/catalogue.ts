import generated from "./_generated.json";
import shelf from "./_shelf.json";
import { addedProducts } from "./additions";
import { productLines } from "./product-lines";
import { departments } from "./departments";

/**
 * Product catalogue: 137 products in 9 groups migrated from the client's
 * asset workbook (`saicom_product_assets.xlsx`) together with the matching
 * photography.
 *
 * Do NOT hand-edit `_generated.json`. It is produced by the asset pipeline;
 * re-run that when new assets arrive. Names come from the workbook verbatim
 * because they carry the existing site's search value.
 *
 * The workbook supplies no prose descriptions, so a product's descriptive line
 * is its category, the real value from the sheet rather than invented copy.
 *
 * Newer products, with makers, models and specifications, are in `additions.ts`.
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
  /** Path under /public. Null where there is no correct photo. */
  image: string | null;
  width?: number;
  height?: number;
  /** What it does, in a sentence. */
  about?: string;
  /* Only on products from `additions.ts`. */
  maker?: string;
  models?: string[];
  facts?: [label: string, value: string][];
  /** The maker's page the facts came from. */
  source?: string;
};

/**
 * The photo supplied for these shows something else, so they have none.
 * TODO(client): the Wi-Fi router photo is a dash cam. Supply the right one.
 */
const WRONG_PHOTO = new Set(["wi-fi-routers"]);

/** The workbook writes abbreviations every which way; these are the usual forms. */
const tidyName = (name: string) =>
  name
    .replace(/\b(Uhf|Rfid|Epabx|Usb|Gps|Ups|Led|Av|Ai|Id)\b/g, (word) => word.toUpperCase())
    .replace("DOME", "Dome")
    .replace("Wi-fi", "Wi-Fi")
    .replace("4g", "4G")
    .replace("Co2", "CO2")
    .replace("FPa", "PA")
    .replace("(T.V)", "(TV)")
    .replace("Invertors", "Inverters")
    .replace("Detector Dfmd", "Detector (DFMD)")
    .replace("4inch 7inch", "(4 and 7 inch)")
    .replace(/(\w)\/ /g, "$1 / ")
    .replace("Paper- Plastic", "Paper and Plastic");

export const products: Product[] = [
  ...(generated.products as Product[]).map((product) => ({
    ...product,
    name: tidyName(product.name),
    about: productLines[product.slug],
    ...(WRONG_PHOTO.has(product.slug) && { image: null }),
  })),
  ...addedProducts,
];

export const productCount = products.length;

export const productsWithImages = products.filter((p) => p.image);

/** Every product photo is 600×400. */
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

/**
 * Display labels only. The first is filed under the wrong heading in the
 * workbook; the rest fix capitals.
 */
const CATEGORY_OVERRIDES: Record<string, string> = {
  "Accessories & Consumable (labeled in HTML)": "Service Plans",
  "CCTV CAMERA": "CCTV Cameras",
  "Led Monitor & Display Wall": "LED Monitor & Display Wall",
  "Gps Tracker": "GPS Tracker",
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
  products: Product[];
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
      products: groupProducts,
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
  const groups = titles.map((title) =>
    products.filter((product) =>
      [product.category, categoryLabel(product)].some((name) => name.toLowerCase() === title.toLowerCase()),
    ),
  );
  /* One from each category in turn, so a short list shows all of them. */
  const longest = Math.max(0, ...groups.map((group) => group.length));
  const matched = [
    ...new Set(Array.from({ length: longest }, (_, i) => groups.flatMap((group) => group[i] ?? [])).flat()),
  ];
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

/* ---- Shelves on /products ---- */

type Size = [width: number, height: number];
const sizes = shelf.sizes as unknown as Record<string, Size>;
const cuts = shelf.cuts as unknown as Record<string, Size>;

/** Photo trimmed to the product itself, so that it stands on the shelf. */
export const shelfPhoto = (slug: string) =>
  !WRONG_PHOTO.has(slug) && sizes[slug] && { src: `/shelf/${slug}.webp`, width: sizes[slug][0], height: sizes[slug][1] };
/** Photo with the background removed, for the display at the top. */
export const cutOut = (slug: string) =>
  cuts[slug] && { src: `/shelf/cut/${slug}.webp`, width: cuts[slug][0], height: cuts[slug][1] };

export const shelves = departments.map((department) => {
  const { first, last = [], categories, only } = department;
  const rank = ({ slug }: Product) => {
    const at = first.indexOf(slug);
    return at >= 0 ? at : last.includes(slug) ? 100 : 50;
  };
  return {
    ...department,
    products: products
      .filter((p) => (only ? only.includes(p.slug) : categories.includes(p.category)))
      .sort((a, b) => rank(a) - rank(b)),
  };
});

/** Maintenance and rental, which have no photo and are not goods. */
export const servicePlans = products.filter((p) => p.group === "Services");
