import { products, type Product } from "@/content/catalogue";
import { brands, type Partner } from "@/content/partners";

/**
 * Catalogue search. The workbook only gives names and categories, so everyday
 * words for the same things are listed here.
 */

const CATEGORY_WORDS: Record<string, string> = {
  "CCTV CAMERA": "cctv security surveillance video",
  "Wi-Fi Cameras": "cctv security surveillance video wireless ip home baby monitor ezykam",
  "4G & Solar Cameras": "cctv security surveillance video wireless sim mobile outdoor farm construction site ezykam",
  "Building Intercom Security System": "entryphone doorphone bell society",
  "Access Control System": "entry door card reader",
  "Electronic Door Lock": "digital latch",
  "Gate Security, Safety & Automation Solutions": "entrance",
  "Intrusion Alarm System (Work & Home)": "burglar burglary thief theft intruder motion sensor siren",
  "Fire Safety Products": "",
  "Smart Key Management System": "cabinet",
  "Sign Board": "signage signs exit",
  Telecommunication: "telephone telecom call",
  "Time Attendance Cum Access Control System": "punching clock staff employee machine",
  "Printer Copier Scanner": "printing",
  "Led Monitor & Display Wall": "screen tv monitor signage",
  Projector: "screen beamer",
  "Electronic Safes & Lockers": "tijori vault",
  "Currency (Note) Counting Machine": "cash money counter",
  "IT Product & Solution": "computer network",
  "Electrical Products": "electric",
  "Accessories & Consumable (labeled in HTML)": "amc service servicing repair maintenance",
};

const PRODUCT_WORDS: Record<string, string> = {
  "dome-camera": "ip",
  "bullet-camera": "ip outdoor",
  "speed-dome-camera": "ptz pan tilt zoom",
  "fish-eye-camera": "fisheye 360",
  "panoramic-cctv-camera": "360",
  "dvr-system-04-to-32-channel": "recorder recording",
  "nvr-system-04-to-64-channel": "recorder recording",
  "nas-box": "storage recorder",
  "mobile-dvr-gps-4g": "vehicle bus recorder",
  "video-door-phone-4inch-7inch": "vdp doorbell",
  "ip-video-door-phone-with-app": "vdp doorbell",
  "body-worn-camera": "bodycam guard police",
  "body-worn-camera-long-recording": "bodycam guard police",
  "ai-edge-box": "artificial intelligence analytics",
  "radar-vehicle-sensor-for-boom-barrier": "loop detector",
  "face-and-palm-attendance-machine": "biometric vein",
  "face-recognition-door-controller": "biometric",
  "long-distance-wireless-bridge": "ptp point wifi",
  "android-video-desk-phone": "voip conference",
  "wi-fi-6-cordless-ip-phone": "voip wireless",
  "guard-walkie-talkie": "radio",
  "flap-barrier": "turnstile",
  "swing-barrier": "turnstile",
  "uhf-long-range-rfid-reader": "fastag tag vehicle",
  "door-frame-metal-detector-dfmd": "security checking",
  "x-ray-baggage-scanner-machine": "luggage bag",
  "guard-tour-patrol-system": "watchman",
  "modular-clean-agent-fire-extinguisher": "gas server",
  "fire-extinguisher-co2": "gas",
  "fpa-sound-system-voice-evacuation-alarm-system": "pa public address announcement",
  "speaker-for-pa-system": "public address announcement",
  "analog-epabx-system": "pbx pabx exchange",
  "digital-epabx-system": "pbx pabx exchange",
  "digital-ip-epabx-system": "pbx pabx exchange voip",
  "key-phones": "desk landline",
  "ip-phone": "voip desk",
  "soft-phone": "voip",
  "robust-a3-device-copier": "xerox photocopier photocopy",
  "all-in-one-printers": "xerox photocopier photocopy scanner",
  "led-television-t-v": "television",
  "wall-mounted-instalock-screen": "projection",
  "av-integration-and-board-room-solutions": "conference meeting audio video",
  "desktop-computer-and-laptop": "pc",
  "wi-fi-access-point": "wireless",
  "wi-fi-routers": "wireless internet modem",
  "wi-fi-range-extender": "wireless booster repeater",
  "surveillance-internal-hard-disk": "hdd cctv storage",
  "computer-internal-hard-disk": "hdd storage",
  "external-hard-drive": "hdd disk storage",
  "dash-cam-car-dvr": "dashcam camera vehicle",
  "ups-invertors-voltage-protection-units": "inverter stabiliser stabilizer backup",
  "analog-telephone-cordless-phone": "landline",
  "payroll-software": "salary",
  "video-analytic-software": "cctv anpr",
  "systems-on-rent": "rental hire renting",
};

const IGNORED = new Set(["a", "an", "and", "for", "of", "the", "to", "with", "in", "on"]);

const normal = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/wi[-\s]fi/g, "wifi")
    .replace(/x[-\s]ray/g, "xray")
    .replace(/e-?pabx/g, "epabx")
    .replace(/t\.v\b/g, "tv")
    .replace(/\bc\W?c\W?t\W?v\b/g, "cctv")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

/** "cameras" and "batteries" become "camera" and "battery". */
const singular = (word: string) => {
  if (word.length < 4 || /(ss|us|is)$/.test(word)) return word;
  if (word.endsWith("ies")) return `${word.slice(0, -3)}y`;
  if (/(ch|sh|x|ss)es$/.test(word)) return word.slice(0, -2);
  return word.endsWith("s") ? word.slice(0, -1) : word;
};
const split = (text: string) => normal(text).split(" ").filter(Boolean).map(singular);

const index = products.map((product) => ({
  product,
  name: split(product.name),
  more: split(`${product.category} ${CATEGORY_WORDS[product.category] ?? ""} ${PRODUCT_WORDS[product.slug] ?? ""} ${product.models?.join(" ") ?? ""}`),
}));
const vocabulary = [...new Set(index.flatMap(({ name, more }) => [...name, ...more]))].filter((w) => w.length > 3);

const begins = (list: string[], word: string) => list.some((item) => item.startsWith(word));

/** Letters to add, drop, change or swap to get from one word to the other. */
function distance(a: string, b: string) {
  const rows = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) rows[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      const change = a[i - 1] === b[j - 1] ? 0 : 1;
      rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + change);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
        rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
    }
  return rows[a.length][b.length];
}

/** The closest word the catalogue does use, if this one is a near miss. */
function corrected(word: string) {
  if (word.length < 4 || index.some(({ name, more }) => begins(name, word) || begins(more, word))) return word;
  let best = word;
  let least = word.length > 6 ? 3 : 2;
  for (const known of vocabulary) {
    if (Math.abs(known.length - word.length) >= least) continue;
    const far = distance(word, known);
    if (far < least) [best, least] = [known, far];
  }
  return best;
}

export type SearchResult = {
  products: Product[];
  /** Brand named in the search. Products are not filed by brand. */
  brand?: Partner;
  /** What was searched for instead, when a word looked misspelt. */
  instead?: string;
};

export function searchCatalogue(query: string): SearchResult {
  let text = normal(query);
  const brand = brands.find(({ name }) => {
    const known = normal(name).split(" ").filter((w) => !["technology", "security", "products", "by"].includes(w));
    const phrase = name.startsWith("Morley") ? "morley" : known.join(" ");
    /* "came" is also the start of "camera", so a brand must be a whole word. */
    const found = [phrase, phrase.replaceAll(" ", "")].find((p) => ` ${text} `.includes(` ${p} `));
    if (found) text = ` ${text} `.replace(` ${found} `, " ").trim();
    return found;
  });
  const typed = split(text).filter((word) => !IGNORED.has(word));
  if (!typed.length) return { products: [], brand };

  const words = typed.map(corrected);
  const found = index
    .map(({ product, name, more }) => {
      const inName = words.filter((word) => begins(name, word)).length + 2 * words.filter((word) => name.includes(word) || more.includes(word)).length;
      const all = words.every((word) => begins(name, word) || begins(more, word));
      return { product, score: all ? 1 + inName : 0 };
    })
    .filter(({ score }) => score)
    .sort((a, b) => b.score - a.score)
    .map(({ product }) => product);
  const changed = found.length > 0 && words.some((word, i) => word !== typed[i]);
  return { products: found, brand, instead: changed ? words.join(" ") : undefined };
}
