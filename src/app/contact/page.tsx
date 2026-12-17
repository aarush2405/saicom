import type { Metadata } from "next";
import { products } from "@/content/catalogue";
import { contact } from "@/content/site";
import { EnquiryForm } from "@/components/contact/enquiry-form";
import { OfficeMap } from "@/components/contact/office-map";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Contact us in Mulund East, Mumbai",
  description: `Call ${contact.phone}, email ${contact.email} or visit our office in Mulund East, Mumbai. ${contact.hours}.`,
  alternates: { canonical: "/contact" },
};

const rowLink = "link inline-flex min-h-11 items-center text-lg";

export default function ContactPage() {
  const productNames = Object.fromEntries(products.map((p) => [p.slug, p.name]));
  return (
    <>
      <PageHero
        title="Contact"
        lede="Call, message or write to us, or fill in the form."
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <dl className="divide-y border-y">
              <div className="py-4">
                <dt className="text-ink-2">Phone</dt>
                <dd>
                  <a href={contact.phoneHref} className={`${rowLink} tabular-nums`}>
                    {contact.phone}
                  </a>
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-ink-2">WhatsApp</dt>
                <dd>
                  <a href={contact.whatsappHref} target="_blank" rel="noreferrer noopener" className={rowLink}>
                    Message us
                  </a>
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-ink-2">Email</dt>
                <dd>
                  <a href={contact.emailHref} className={rowLink}>
                    {contact.email}
                  </a>
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-ink-2">Hours</dt>
                <dd className="mt-1 text-lg">{contact.hours}</dd>
              </div>
              <div className="py-4">
                <dt className="text-ink-2">Office</dt>
                <dd className="mt-1">
                  <address className="text-lg not-italic leading-relaxed">
                    {contact.address.line1}
                    <br />
                    {contact.address.line2}
                    <br />
                    {contact.address.city} {contact.address.pin}
                  </address>
                </dd>
              </div>
            </dl>
            <OfficeMap />
          </div>
          {/* Links that fill in the form open here. Wide screens show it without scrolling. */}
          <div id="enquiry" className="scroll-mt-4 lg:col-span-7 lg:scroll-mt-[60rem]">
            <EnquiryForm productNames={productNames} />
          </div>
        </div>
      </Section>
    </>
  );
}
