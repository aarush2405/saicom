import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * Content Security Policy.
 *
 * Pages are prerendered, so there is no per-request nonce: Next.js needs
 * 'unsafe-inline' for its bootstrap scripts. Everything else is locked to this
 * origin. The one exception is the Google Maps frame, which the contact page
 * only loads after a visitor asks for it.
 *
 * Adding analytics, a chat widget or a form endpoint means extending this list.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "frame-src https://www.google.com https://maps.google.com",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  /**
   * One day on purpose. Under HSTS an expired certificate locks visitors out
   * with no way past the warning. Raise to 31536000 once the certificate
   * renews automatically.
   */
  ...(isDev ? [] : [{ key: "Strict-Transport-Security", value: "max-age=86400" }]),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  /**
   * Every image is already sized for the web. Serving them as plain files means
   * the on-demand image endpoint, a recurring source of advisories, is unused.
   */
  images: { unoptimized: true },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      // Indexed address from the previous site.
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/:page(product1|product2).html", destination: "/products", permanent: true },
      { source: "/:page(services-detail|services).html", destination: "/services", permanent: true },
      { source: "/:page(career|careers).html", destination: "/careers", permanent: true },
      { source: "/contact-feedback.html", destination: "/contact", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/:page(blog|blog-single).html", destination: "/solutions", permanent: true },
      // Placeholder page removed until there are articles to publish.
      { source: "/blog", destination: "/solutions", permanent: false },
    ];
  },
};

export default nextConfig;
