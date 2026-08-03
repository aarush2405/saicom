import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { contact, footerNav, site } from "@/content/site";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      {/* Gold horizon glow, anchored to the top edge. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-40 h-80 opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(60% 100% at 50% 100%, rgba(198,161,91,0.35), transparent 70%)",
        }}
      />

      <Container size="wide" className="relative">
        <div className="grid gap-14 py-20 lg:grid-cols-12 lg:py-24">
          {/* Identity + contact */}
          <div className="lg:col-span-4">
            <Logo invert />
            <p className="type-lede mt-6 max-w-sm text-white/50">{site.description}</p>

            <ul className="mt-10 space-y-4 text-[0.875rem]">
              <li>
                <a
                  href={contact.phoneHref}
                  className="group inline-flex items-start gap-3 text-white/70 transition-colors hover:text-white"
                >
                  <Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                  {contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={contact.emailHref}
                  className="group inline-flex items-start gap-3 text-white/70 transition-colors hover:text-white"
                >
                  <Mail className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-start gap-3 text-white/70 transition-colors hover:text-white"
                >
                  <MessageCircle className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                  WhatsApp enquiry
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/50">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                <address className="not-italic leading-relaxed">
                  {contact.address.line1}
                  <br />
                  {contact.address.line2}
                  <br />
                  {contact.address.city} – {contact.address.pin}
                </address>
              </li>
            </ul>

            {/* Registration and empanelment badges, as carried on the current site. */}
            <div className="mt-10">
              <p className="type-eyebrow text-white/30">Registered with</p>
              <span className="mt-4 inline-flex rounded-xl bg-white/90 p-3">
                <Image
                  src="/registrations.png"
                  alt="Government and industry body registrations held by Saicom Technologies"
                  width={460}
                  height={203}
                  loading="lazy"
                  className="h-auto w-auto max-w-[15rem]"
                />
              </span>
            </div>
          </div>

          {/* Sitemap */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            {footerNav.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="type-eyebrow text-gold-bright">{column.title}</h2>
                <ul className="mt-6 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-1 text-[0.875rem] text-white/55 transition-colors duration-300 hover:text-white"
                      >
                        {link.label}
                        <ArrowUpRight
                          className="size-3 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                          aria-hidden
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Oversized wordmark as a base rule */}
        <div aria-hidden className="border-t border-line-invert pt-10">
          <p className="type-display select-none text-[length:var(--text-display-lg)] leading-[0.8] text-white/[0.06]">
            Saicom Technologies
          </p>
        </div>

        <div className="flex flex-col gap-4 border-t border-line-invert py-8 text-[0.75rem] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="uppercase tracking-[0.18em]">{contact.hours}</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
