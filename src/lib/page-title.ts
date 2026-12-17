import { site } from "@/content/site";

/** What Google shows of a title before cutting it short. */
const SHOWN = 60;

/** "Dome Camera in Mumbai | Saicom Technologies", less whatever will not fit. */
export function productTitle(name: string) {
  const brand = ` | ${site.name}`;
  const local = `${name} in Mumbai`;
  if (local.length + brand.length <= SHOWN) return { absolute: local + brand };
  if (name.length + brand.length <= SHOWN) return { absolute: name + brand };
  return { absolute: local.length <= SHOWN ? local : name };
}

/** Joins the sentences that fit in a search result's two lines. */
export function pageDescription(...sentences: string[]) {
  return sentences.reduce((text, next) => (text.length + next.length < 158 ? `${text} ${next}` : text));
}
