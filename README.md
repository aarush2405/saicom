# Saicom Technologies — Website

Premium enterprise website for Saicom Technologies, built to the v3.0 PRD.

**Status:** every route in the navigation resolves — **190 pages, zero 404s.**
Remaining PRD scope is listed under [Roadmap](#roadmap).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck  # tsc --noEmit
```

---

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 15.5 (App Router, Turbopack) |
| UI | React 19, TypeScript, Tailwind CSS v4 |
| Motion | Motion (Framer Motion 12), GSAP + ScrollTrigger, Lenis |
| Carousel | Embla |
| Forms | React Hook Form + Zod (installed, used from the contact page onward) |
| Icons | lucide-react |

Tailwind v4 is configured entirely in CSS — there is no `tailwind.config.js`.
Design tokens live in the `@theme` block at the top of `src/app/globals.css`.

---

## Structure

```
src/
  app/
    layout.tsx          Fonts, metadata, JSON-LD, header/footer shell
    page.tsx            Homepage (section order = PRD §7)
    not-found.tsx       Branded 404
    globals.css         Design tokens + primitives. Start here.
    robots.ts           Derived from content
    sitemap.ts          Derived from navigation + content, so it can't drift
    about/ contact/ support/ careers/ blog/ projects/ brands/
    privacy/ terms/
    products/   page + [slug]  ← [slug] serves both groups and products
    solutions/  page + [slug]  ← 8
    industries/ page + [slug]  ← 9
    services/   page + [slug]  ← 5
  components/
    home/               One file per homepage section
    layout/             Header, footer, PageHero, LegalPage
    motion/             SmoothScroll, Reveal, TextReveal, Counter, Parallax
    products/           ProductCard
    contact/            EnquiryForm
    ui/                 Button, Container, Faq, CtaBand, Marquee, Logo, …
  content/              ALL copy and data. See below.
  lib/
    motion.ts           Shared easing, durations, variants
    utils.ts            cn()
```

### Routes

| Route | Count | Notes |
| --- | --- | --- |
| `/` | 1 | Homepage, 11 sections |
| `/products`, `/products/[slug]` | 147 | Index + 9 groups + 137 products |
| `/solutions`, `/solutions/[slug]` | 9 | Overview, benefits, process, products, FAQs |
| `/industries`, `/industries/[slug]` | 10 | Challenges, solutions, products, references |
| `/services`, `/services/[slug]` | 6 | Installation, AMC, Maintenance, Rentals, Buyback |
| `/about` `/contact` `/support` `/careers` `/blog` `/projects` `/brands` | 7 | |
| `/privacy` `/terms` | 2 | |
| `not-found` | — | Branded 404 for genuinely unknown URLs |

One dynamic segment serves both shapes of `/products/<slug>`: group slugs are
checked first, then products. Same file, no route collision.

### Content

Every word and number on the site comes from `src/content/`:

- `site.ts` — company facts, contact details, navigation, footer columns
- `about.ts` — About page copy. **Client's own words, verbatim** — do not rewrite
- `solutions.ts` — eight pillars, each with full landing-page content
- `industries.ts` — nine sectors, each with challenges and mapped solutions
- `services.ts` — five service lines, each with inclusions and FAQs
- `catalogue.ts` — 137 products in 9 groups and 30 categories, with photography
- `partners.ts` — 28 brand partners and 16 clients, with logos
- `company.ts` — story, timeline, stats, process, testimonials
- `legal.ts` — privacy policy and terms of use
- `_generated.json` — **do not hand-edit.** Output of the asset pipeline.

Solution and industry pages reference the catalogue by **category title**, and
those titles are resolved against the real product data at render time. If a
title stops matching, that section renders empty rather than showing invented
products.

Components never hardcode copy. This keeps edits in one place and means the
folder can be lifted into Sanity later by replacing each module with a fetch —
no component changes required.

### Asset pipeline

`scripts/build-assets.py` is the single source of truth for imported assets. It
reads `saicom_product_assets.xlsx` and the extracted archives, copies every
image into `/public` under a slug derived from the product name, and writes
`src/content/_generated.json`.

```bash
python scripts/build-assets.py
```

Unzip new archives into `assets/_extracted/{brands,clients,products}/` first,
then re-run. Product names, categories and groups come from the workbook
verbatim — they carry the current site's search value and should not be tidied
without sign-off.

The workbook supplies **no prose descriptions**, only names and categories, so
a product's descriptive line on the card is its category. Marketing copy for
each product is still to be written.

> **Search `TODO(client)` before launch.** Those markers flag every value that
> is not yet verified. Currently: three middle milestone years, the leadership
> photograph, the featured-product selection, and all three testimonials. The
> testimonials are written as obvious placeholders and must not ship.
>
> Brand and client names were read off the supplied logo artwork, which carried
> no labels. Two are best-effort and need confirming: **IOT** (c3) and
> **ACH CF** (c15) are initialisms with no expansion printed on the logo.

### Facts, and where they came from

| Fact | Source |
| --- | --- |
| Established 2005, Proprietorship, proprietor R. Nalavade, GST 2017 | IndiaMART GST-verified company profile |
| Business hours 10:00–18:30 | saicom.co.in contact page |
| Address, phone, email, Facebook | saicom.co.in |
| MSME registration, BNI membership | Registration badge on saicom.co.in footer |
| About Us copy and the six "Why Saicom" points | Supplied by client, reproduced verbatim |
| 137 products, 30 categories, 28 brands, 16 clients | Counted from the asset workbook and archives |

The homepage statistics band deliberately **omits** projects delivered, devices
installed and cities covered. Those are the numbers a visitor most wants, and
none of them could be verified — inventing them would undercut everything else
on the site. Supply real figures and they drop straight into `company.ts`.

---

## Design system

Defined once in `globals.css` `@theme`:

**Colour** — `ink` `#111111` (with an 800/700/600/400/300 ramp), `paper` white
plus two warm tints for alternating bands, and `gold` `#C6A15B` as the single
accent. Gold is used for hairlines, eyebrow labels, timeline nodes, focus rings
and exactly one button variant. If two gold buttons are ever on screen at once,
one of them is wrong.

**Typography** — display type is `--font-display`, body and UI are Inter.

The PRD specifies **Canela**, which is a licensed commercial typeface and cannot
be fetched at build time. Cormorant Garamond stands in — same high-contrast
serif register. To swap in the real thing once licensed:

1. Drop the web font files into `src/app/fonts/`.
2. Register them with `next/font/local` in `layout.tsx`, exposing the CSS
   variable `--font-canela`.
3. Nothing else changes — `--font-display` already prefers `--font-canela` and
   falls back to Cormorant.

**Motion** — all easing and duration come from `src/lib/motion.ts`, so the whole
site moves with one hand. Lenis drives smooth scrolling off the GSAP ticker
(single rAF loop, no contention with ScrollTrigger). Everything is disabled
under `prefers-reduced-motion`, including Lenis itself.

---

## Assets

**In place** — 134 product photographs (600×400), 28 brand logos, 16 client
logos, the company logo, the registrations badge, and generated app icons.

**Still needed:**

| Slot | Path / constant | Spec |
| --- | --- | --- |
| Hero video | `HERO_VIDEO` in `components/home/hero.tsx` | H.264 MP4, ~8s seamless loop, <3 MB, 1920×1080, muted |
| Hero poster | `HERO_POSTER`, same file | JPG, first frame of the loop |
| Story photograph | `components/home/story.tsx` | 4:5 portrait — install or team shot |
| Missing product shots | `/public/products/` | 3 of 137 have no image: both AMC plans and Systems on Rent |
| Transparent logo | `/public/logo.png` | See below |

### About the logo

The supplied logo is a **raster crest matted on white**, with red and blue flag
bars that run off the artboard edge. It has been trimmed of its outer margin,
but it cannot sit on a dark ground without carrying a white box with it.

So the lockup rule is: **crest on light surfaces, wordmark on dark.** The
header shows the wordmark while it floats over the hero and swaps to the crest
once it condenses onto white. Nothing about the artwork is altered.

A transparent **SVG** lockup plus a knockout version for dark grounds would let
the crest appear everywhere, including the hero and footer. Worth commissioning.

### Not used

`assets/files.zip` contains five Word documents (protocol framework, project
proposal, hardware requirement list, quotations, literature review). They read
as project paperwork rather than website content, so nothing references them.
Say the word if they were meant for the Downloads centre.

---

## Accessibility

WCAG AA is a requirement, not a pass at the end. Already in place: skip link,
one visible focus style site-wide, `aria-expanded` on the nav triggers, Escape
closes the menu, body scroll lock behind the mobile drawer, labelled landmarks
and headings on every section, `aria-hidden` on all decorative layers, and full
reduced-motion support. Masked text reveals render complete text nodes, so
headings are readable by assistive tech mid-animation.

---

## Performance note

First Load JS is ~247 kB shared, above where it wants to be for a Lighthouse
95+ target. The bulk is the animation stack — GSAP + ScrollTrigger + Motion +
Lenis — which the PRD (§18) specifies by name, so it has been kept.

If the budget matters more than the stack, GSAP is only doing two things (the
hero scrub and the ScrollTrigger/Lenis bridge) and both have Motion equivalents
already used elsewhere in the codebase. Dropping GSAP would remove roughly 60 kB
from every page. Worth a decision before the products portal adds search and
filtering on top.

All 190 routes are statically prerendered, so the HTML and images are the fast
part; the JS budget is the only thing standing between this and a 95+ score.

---

## Roadmap

**Delivered:** design system, motion layer, header and footer, homepage (PRD §7),
products catalogue with detail pages (§8 partial), eight solution pages (§9),
nine industry pages (§10), projects (§11), brands (§12), five service pages
(§13), blog shell (§14), careers (§15), contact with map and form (§16), SEO
metadata and structured data (§21), accessibility baseline (§22), branded 404.

**Outstanding:**

1. **Products portal depth** (§8) — instant search with autocomplete, faceted
   filters, product comparison, downloads centre. The data layer supports all
   four; the UI is not built.
2. **Per-product content** — the workbook carries names and categories only. No
   specifications, datasheets, manuals, product videos or prose descriptions.
3. **Blog articles** (§14) — six topics are scoped on `/blog`; none written.
4. **Case studies** (§11) — need documented projects with client permission.
5. **Form backend** (§16, §24) — the enquiry form validates and hands off to
   WhatsApp or email. A server endpoint with reCAPTCHA and rate limiting is
   still required, plus CRM delivery.
6. **CMS** (§8) — content currently lives in typed local modules by decision;
   the folder is structured for a Sanity swap.
7. **Analytics, chatbot, configurator, dealer/customer portals** (§25).
8. **Legal review** — `content/legal.ts` is drafted to match what the site
   actually does, but has not been reviewed by a legal adviser.
