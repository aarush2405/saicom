import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { contact } from "@/content/site";
import { PageHero } from "@/components/layout/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Faq } from "@/components/ui/faq";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Support",
  description: `Report a fault to Saicom Technologies on ${contact.phone}, by WhatsApp or at ${contact.email}. ${contact.hours}.`,
  alternates: { canonical: "/support" },
};

const PREPARE = [
  "Site name and address as it appears on your invoice or contract",
  "What the system is: a recorder, panel, barrier, reader or EPABX",
  "Make and model if it is on the label",
  "What it is doing, and when it started",
  "Any error text or LED pattern on the panel or recorder display",
  "Whether the site is under AMC, and which type",
];

const FAQS = [
  {
    question: "How do I know whether my site is under AMC?",
    answer:
      "Your contract will state whether it is Comprehensive or Non-Comprehensive, and the period it runs for. If you cannot find it, call or WhatsApp us with the site name and we will confirm from our records.",
  },
  {
    question: "What is the difference in response between AMC and call-basis?",
    answer:
      "AMC sites are attended on the terms set out in the contract, including scheduled preventive visits. Call-basis attendance is scheduled against the queue and carries a visit charge, quoted before we attend.",
  },
  {
    question: "My cameras are recording but I cannot view them remotely.",
    answer:
      "That is almost always a network change rather than a fault in the recorder, a new router, a changed broadband connection, or an ISP that has moved you behind carrier-grade NAT. Tell us what changed on the connection and we can usually resolve it without a site visit.",
  },
  {
    question: "The fire panel is showing a fault but there is no fire.",
    answer:
      "Do not silence and ignore it. A fault condition usually means a device, a loop or a battery needs attention, and the panel will not detect reliably until it is cleared. Note the exact text on the display and call us.",
  },
  {
    question: "Can you support a system another company installed?",
    answer:
      "In most cases yes. We survey it first and tell you honestly what is serviceable. Where part of it is beyond economic repair we will say so rather than keep charging visits against it.",
  },
  {
    question: "Do you supply spares for older equipment?",
    answer:
      "Where the manufacturer still makes them, yes. Where a product has been discontinued we will say so and suggest the nearest current equivalent.",
  },
];

export default function SupportPage() {
  return (
    <>
      <PageHero
        title="Support"
        lede="Call during office hours, or send a photo of the fault on WhatsApp. A picture of the panel or recorder screen helps most."
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink variant="invert" href={contact.phoneHref} className="tabular-nums">
            <Phone className="size-5" strokeWidth={1.5} aria-hidden />
            {contact.phone}
          </ButtonLink>
          <ButtonLink href={contact.whatsappHref} variant="outline-invert">
            <MessageCircle className="size-5" strokeWidth={1.5} aria-hidden />
            WhatsApp
          </ButtonLink>
          <ButtonLink href={contact.emailHref} variant="outline-invert">
            <Mail className="size-5" strokeWidth={1.5} aria-hidden />
            {contact.email}
          </ButtonLink>
        </div>
        <p className="mt-4 text-white/80">{contact.hours}</p>
      </PageHero>

      <Section title="Have this ready">
        <ol className="max-w-3xl divide-y border-y">
          {PREPARE.map((item, index) => (
            <li key={item} className="flex gap-4 py-4">
              <span className="font-mono text-sm leading-7 text-ink-3">{index + 1}</span>
              {item}
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-2xl text-ink-2">
          Please do not send passwords or camera logins by email or WhatsApp.
        </p>
      </Section>

      <Section tone="mist" title="Common questions">
        <Faq items={FAQS} />
        <p className="mt-8 text-ink-2">
          No contract yet? Read about{" "}
          <Link href="/services/amc" className="link">
            annual maintenance contracts
          </Link>{" "}
          or{" "}
          <Link href="/services/maintenance" className="link">
            call-basis visits
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
