# Saicom Technologies website

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck
npm run lint
```

Next.js 15 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4,
lucide-react and three.js (homepage model only, loaded after the page). Every
page is prerendered. Other motion is CSS. There is no database. The one server
endpoint, `/api/enquiry`, emails enquiries, so the host must run Node.js.

## Where things are

```
src/content/      All copy and data
  site.ts         Company facts, contact details, navigation, footer
  about.ts        About page copy, in the client's own words. Do not rewrite
  solutions.ts    Eight systems. Their order sets the plan numbers
  plan.ts         The homepage sample building: walls, devices, cable runs, trial messages
  sectors.ts      Nine sector buildings: rooms, furniture, devices, the visitor's walk
  departments.ts  How /products is grouped, and which products lead each shelf
  industries.ts services.ts catalogue.ts partners.ts company.ts legal.ts
  _generated.json Output of scripts/build-assets.py. Do not edit by hand
src/app/          Routes. globals.css holds the design tokens
src/components/   home, plan, about, layout, products, solutions, services, contact, ui
next.config.ts    Security headers and redirects from old addresses
```

`/products/[slug]` serves both the 9 groups and the products. Solution and
industry pages pick products by category title, so a renamed category empties
those sections.

`python scripts/build-assets.py` rebuilds product images and `_generated.json`
from the workbook in `assets/`. Then run `python scripts/build-shelf.py`, which
trims the photos for the shelves on `/products` and cuts out the display items.

## Design

The idea is the site survey drawing. Each system has a number and a symbol, used
on the floor plan and everywhere else that system appears.

- Navy from the crest is the action colour. Red marks the current page and
  errors. Gold appears only inside the plans, with
  one further colour per system on the sector buildings.
- IBM Plex Sans for text, IBM Plex Mono for plan numbers.
- Sentence case, plain words, and no claim that has not been confirmed.
- Touch targets are at least 44px high and form inputs are 16px.

The floor plan is a sample building and is labelled as one.

### Motion

Something causes every movement. No idle floating and no fade on scroll.

- **Homepage model** (`components/plan/site-model.ts`, parts in `model-kit.ts`).
  The headline changes with the system shown. The server-rendered plan
  stands up into a 3D model built from `plan.ts` and acts out each system for
  nine seconds. It can be paused, turned and chosen by hand. It stops when off
  screen. The flat drawing stays for reduced motion, data saving, slow
  connections, no WebGL, and devices that cannot keep up.
- **Sector buildings** (`components/plan/sector-model.ts`, on the homepage and
  industry pages). A visitor walks through and the systems respond. Systems can
  be shown alone or together, each in its own colour (`SYSTEM_COLOR`), and every
  device can be tried. Loaded only when scrolled to.
- **Logo** (`components/ui/crest.css`). Four arms and the medallion, cut from the
  supplied artwork into `public/brand/crest-parts.webp`. They assemble on load,
  tilt with the pointer and turn over on hover, tap or keyboard focus.
- **System pages.** Trying a device sends its signal along the real cable route.
- **WhatsApp button** (`components/layout/whatsapp-button.tsx`). A panel writes the
  message from a few choices, starting from the page being read.
- Also the survey sheet, recording calculator, shop display
  and crest on the About page.

## Security

- Headers are set in `next.config.ts`: Content Security Policy, framing denied,
  MIME sniffing off, referrer, permissions and cross-origin policies, and HSTS.
  **Check that the host sends them**; a plain static host will not.
- The policy allows inline scripts, because prerendered Next.js pages need them.
  A nonce would force every page to render on request.
- HSTS lasts one day on purpose. Raise `max-age` once certificate renewal is
  automatic; a long value would lock visitors out if the certificate lapsed.
- `/api/enquiry` accepts posts from this site only, repeats every check, caps the
  size, and allows 5 enquiries an hour per visitor and 60 in total. The counts
  are held in memory per server instance. Nothing is stored or logged. Values in
  links are checked against fixed lists.
- Google Maps loads only when the visitor asks for it.
- Run `npm audit` before each release.

## Enquiry email

Enquiries go to `contact.email` in `site.ts`, through Saicom's Google mailbox.

1. Sign in to the Google account for that mailbox, with 2-Step Verification on.
2. Create an app password at https://myaccount.google.com/apppasswords
3. Enter the values from `.env.example` in the host's settings, or in
   `.env.local` on this computer. Restart the site.
4. Send a test enquiry and check that it arrives.

Until then the form offers WhatsApp and email instead.

## Facts

| Fact | Source |
| --- | --- |
| Address, phone, email, 10:00 to 18:30 | saicom.co.in, read from search listings |
| Monday to Saturday | WorkIndia listing |
| Established 2005 | IndiaMART. Justdial says 2000 |
| Mulund East | saicom.co.in. Justdial says Mulund West |
| 137 products, 28 brands, 16 clients | Supplied workbook and logo files |
| 23 newer products, with specifications | Makers' own product pages, listed in `src/content/additions.ts` |

## To confirm before launch

Search the code for `TODO(client)`.

1. Founding year, and the "21 years" in the client's About copy that follows from it
2. Client names "IOT" and "ACH CF", and permission to show every client logo
3. Any licence needed for fire work, and the rules for Aadhaar-based attendance
   and for CCTV certification
4. Legal review of the privacy policy and terms
5. The eight products shown on the homepage

## Still needed

- Photographs of the team, the office and finished work
- A correct photo for Wi-Fi Routers. The supplied one shows a dash cam
- Specifications for each product. Three have no picture: both AMC plans and
  Systems on Rent
- A vector logo with a transparent background

## Connecting www.saicom.co.in

Every canonical link, the sitemap and `robots.txt` already use `https://www.saicom.co.in`, so search engines will only treat the site as settled once that domain opens it.

1. Add the domain in the hosting project and point its DNS there. Old addresses (`/product1.html`, `/contact.html` and others) then redirect by themselves; see `next.config.ts`.
2. Check that `https://` opens without a warning. The old site never answered on `https://`.
3. Add the domain in Google Search Console and submit `https://www.saicom.co.in/sitemap.xml`.
4. Put the same name, address, phone number and web address in the Google Business Profile.
