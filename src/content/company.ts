/**
 * Story, stats, process, industries and testimonials.
 *
 * IMPORTANT — anything marked TODO(client) is a placeholder written to make the
 * layout real, not a claim of fact. Confirm every number and quote before
 * launch; several of these are outward-facing statements about the business.
 */

import { categoryCount, productCount } from "./catalogue";
import { brands, clients } from "./partners";
import { solutions } from "./solutions";

/* -------------------------------------------------------------------------- */
/* Story                                                                       */
/* -------------------------------------------------------------------------- */

export const story = {
  eyebrow: "Since 2005",
  heading: "Two decades of getting it right the first time.",
  /** Condensed from the existing site's About copy. */
  body: [
    "Saicom began in telecommunications and grew into a complete solutions provider across electronic security, IP systems, fire and safety, and home and office automation.",
    "We are not a box mover. Our sales engineers specify what a site actually needs — current requirement and future headroom — and our own engineers commission, maintain and support it long after handover.",
  ],
  pillars: [
    {
      title: "Mission",
      body: "To be the complete solution provider for security, communication and infrastructure — from specification to lifetime support.",
    },
    {
      title: "Vision",
      body: "Systems that stay current. Our engineers track new technology continuously and implement change as it becomes necessary, not years later.",
    },
    {
      title: "Values",
      body: "Value for money, prompt and reliable service, and installations that earn repeat and referral business.",
    },
  ],
  /**
   * 2005 and 2017 are documented (IndiaMART / GST records). The intermediate
   * years describe the sequence the company's own About copy sets out but
   * without dating it.
   * TODO(client): confirm the middle three years.
   */
  timeline: [
    { year: "2005", label: "Founded", body: "Established in Mumbai as a telecommunications sales and service organisation." },
    { year: "2010", label: "Electronic security", body: "Expanded into CCTV, access control and IP surveillance systems." },
    { year: "2014", label: "Fire & automation", body: "Added fire and safety solutions and home and office automation." },
    { year: "2017", label: "Formalised", body: "GST registered; MSME registration and BNI membership in place." },
    { year: "2020", label: "Screening & thermal", body: "Deployed thermal fever screening and contactless access at scale." },
    { year: "Today", label: "Complete solutions", body: "137 products across security, telecom, automation and IT, from one accountable partner." },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Stats                                                                       */
/* -------------------------------------------------------------------------- */

export type Stat = {
  value: number;
  /** Rendered after the number — "+", "%", "k". */
  suffix?: string;
  label: string;
};

/**
 * Every figure here is one we can stand behind: counted from the catalogue and
 * partner data, or taken from the company's GST-verified public record.
 *
 * Deliberately NOT included: projects delivered, devices installed, cities
 * covered. Those are the numbers a visitor most wants, and inventing them is
 * the fastest way to lose the trust the rest of this site is built to earn.
 * TODO(client): supply real figures for those and they can be added here.
 */
export const stats: Stat[] = [
  { value: new Date().getFullYear() - 2005, suffix: "+", label: "Years in operation" },
  { value: productCount, label: "Products catalogued" },
  { value: categoryCount, label: "Product categories" },
  { value: brands.length, label: "Brand partnerships" },
  { value: solutions.length, label: "Solution disciplines" },
  { value: clients.length, suffix: "+", label: "Reference clients" },
];

/* -------------------------------------------------------------------------- */
/* Process                                                                     */
/* -------------------------------------------------------------------------- */

export const process = [
  {
    step: "01",
    title: "Discover",
    body: "We walk the site, map the risk and understand what the building actually has to protect.",
  },
  {
    step: "02",
    title: "Consult",
    body: "Sales engineers specify to requirement and budget — with headroom for what comes next.",
  },
  {
    step: "03",
    title: "Design",
    body: "Layouts, cable schedules, network load and storage sizing, documented before a screw turns.",
  },
  {
    step: "04",
    title: "Install",
    body: "Our own trained technicians commission the system and hand over a tested, documented install.",
  },
  {
    step: "05",
    title: "Support",
    body: "AMC, call-basis visits, rentals and buyback — the relationship continues after the invoice.",
  },
] as const;

/* Industries now live in `industries.ts`; brands and clients in `partners.ts`,
   generated from the supplied logo assets. */

/* -------------------------------------------------------------------------- */
/* Testimonials                                                                */
/* -------------------------------------------------------------------------- */

/**
 * PLACEHOLDER COPY. These are not real quotes from real customers and must not
 * ship as-is. Replace with attributed, approved testimonials before launch.
 */
export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  /** Set once a real video testimonial exists (PRD §7). */
  video?: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Placeholder quote — replace with an approved customer statement about the specification and handover process.",
    author: "Client name",
    role: "Facilities Head, Manufacturing",
  },
  {
    quote:
      "Placeholder quote — replace with an approved customer statement about response times and AMC support.",
    author: "Client name",
    role: "IT Manager, Healthcare",
  },
  {
    quote:
      "Placeholder quote — replace with an approved customer statement about a multi-site rollout.",
    author: "Client name",
    role: "Estate Manager, Commercial",
  },
];
