import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { contact, site } from "@/content/site";
import { JsonLd } from "@/components/json-ld";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { PhoneBar } from "@/components/layout/phone-bar";
import "./globals.css";

/** Self-hosted by Next.js at build time, so no request goes to Google Fonts. */
const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/** Plan numbers and quantities only. */
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const title = `${site.name} | ${site.tagline}`;
const share = { url: "/brand/share.jpg", width: 1200, height: 630, alt: `${site.name} crest` };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    images: [share],
  },
  twitter: { card: "summary_large_image", images: [share.url] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#ffffff", viewportFit: "cover" };

const organisation = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.url}/#business`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/brand/crest.webp`,
  image: `${site.url}/brand/share.jpg`,
  description: site.description,
  telephone: contact.phone,
  email: contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${contact.address.line1}, ${contact.address.line2}`,
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    postalCode: contact.address.pin,
    addressCountry: "IN",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "10:00",
    closes: "18:30",
  },
  areaServed: { "@type": "City", name: "Mumbai" },
  sameAs: [contact.social.facebook],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${plexSans.variable} ${plexMono.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-control focus:bg-navy focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <WhatsAppButton />
        <PhoneBar />
        <JsonLd data={organisation} />
      </body>
    </html>
  );
}
