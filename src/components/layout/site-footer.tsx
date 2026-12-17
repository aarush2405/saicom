import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { contact, footerNav, site } from "@/content/site";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function SiteFooter() {
  return (
    <footer className="on-navy bg-navy-deep text-white">
      {/* Room below the last line for the phone bar and the WhatsApp button. */}
      <Container className="pb-28 pt-10 md:pb-24 md:pt-12 lg:pt-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="text-section leading-tight tracking-[-0.015em]">Tell us about your building</h2>
            <p className="mt-3 text-white/80">
              What it is, what is installed now and what is bothering you. We will say what we would
              look at first.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 lg:flex">
            <ButtonLink href="/contact?intent=survey#enquiry" variant="invert">
              Request a survey
            </ButtonLink>
            <ButtonLink href={contact.phoneHref} variant="outline-invert" className="max-md:hidden">
              <Phone className="size-5" strokeWidth={1.5} aria-hidden />
              Call
            </ButtonLink>
            <ButtonLink href={contact.whatsappHref} variant="outline-invert" className="max-md:hidden">
              <MessageCircle className="size-5" strokeWidth={1.5} aria-hidden />
              WhatsApp
            </ButtonLink>
          </div>
        </div>

        <div className="mt-8 grid gap-8 border-t border-line-invert pt-8 md:mt-12 md:gap-10 md:pt-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-lg font-semibold">{site.name}</p>
            <address className="mt-3 not-italic leading-relaxed text-white/80">
              {contact.address.line1}
              <br />
              {contact.address.line2}
              <br />
              {contact.address.city} {contact.address.pin}
            </address>
            <p className="mt-3 text-white/80">{contact.hours}</p>
            <p className="mt-2 flex flex-col items-start">
              <a href={contact.phoneHref} className="inline-flex min-h-11 items-center tabular-nums underline-offset-4 hover:underline">
                {contact.phone}
              </a>
              <a href={contact.emailHref} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                {contact.email}
              </a>
              <a
                href={contact.social.facebook}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
              >
                Facebook
              </a>
            </p>
            <Image
              src="/registrations.png"
              alt="MSME registered and BNI member"
              width={460}
              height={203}
              className="mt-4 h-16 w-auto rounded-control bg-white p-2"
            />
          </div>

          <nav aria-label="Footer" className="grid gap-x-6 gap-y-8 md:grid-cols-4 lg:col-span-8">
            {footerNav.map((column) => (
              /* On phones the menu in the bar already lists the rest. */
              <div key={column.title} className={column.title === "Company" ? undefined : "max-md:hidden"}>
                <h3 className="font-medium">{column.title}</h3>
                <ul className="mt-2 max-md:grid max-md:grid-cols-2 max-md:gap-x-6">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="flex min-h-11 items-center text-[0.9375rem] leading-snug text-white/80 underline-offset-4 hover:text-white hover:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line-invert pt-6 text-sm text-white/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p className="flex gap-6">
            <Link href="/privacy" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
              Privacy
            </Link>
            <Link href="/terms" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
              Terms
            </Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}
