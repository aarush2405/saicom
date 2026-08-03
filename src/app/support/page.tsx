import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MessageCircle, Phone } from "lucide-react";
import { contact } from "@/content/site";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { Faq } from "@/components/ui/faq";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { TextReveal } from "@/components/motion/text-reveal";

export const metadata: Metadata = {
  title: "Support",
  description: `Report a fault or reach the Saicom Technologies service desk on ${contact.phone}, WhatsApp or ${contact.email}. ${contact.hours}.`,
  alternates: { canonical: "/support" },
};

const CHANNELS = [
  {
    label: "Telephone",
    detail: contact.phone,
    href: contact.phoneHref,
    note: "Fastest during business hours.",
    icon: Phone,
  },
  {
    label: "WhatsApp",
    detail: "Message the service desk",
    href: contact.whatsappHref,
    note: "Send photographs of the fault or the panel display.",
    icon: MessageCircle,
    external: true,
  },
  {
    label: "Email",
    detail: contact.email,
    href: contact.emailHref,
    note: "Best for anything with an attachment or a purchase order.",
    icon: Mail,
  },
];

const PREPARE = [
  "Site name and address as it appears on your invoice or contract",
  "What the system is — recorder, panel, barrier, reader, EPABX",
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
      "That is almost always a network change rather than a fault in the recorder — a new router, a changed broadband connection, or an ISP that has moved you behind carrier-grade NAT. Tell us what changed on the connection and we can usually resolve it without a site visit.",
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
      "Where the manufacturer still produces them, yes — we source through the official channel because we hold direct partnerships. Where a product is genuinely end-of-life we will tell you and propose the nearest current equivalent.",
  },
];

export default function SupportPage() {
  return (
    <>
      <PageHero
        eyebrow="Support"
        lines={["Something not", "working?"]}
        lede="Tell us the site and what it is doing. Most faults are diagnosed on the phone, and a good number are resolved without a visit."
        breadcrumb={{ trail: [{ label: "Home", href: "/" }], current: "Support" }}
      >
        <Reveal delay={0.45}>
          <p className="mt-12 inline-flex items-center gap-2.5 rounded-full border border-white/20 px-5 py-3 text-[0.875rem] text-white/70">
            <Clock className="size-4 text-gold" aria-hidden />
            {contact.hours}
          </p>
        </Reveal>
      </PageHero>

      {/* Channels */}
      <section className="bg-paper py-[clamp(5rem,10vw,9rem)]">
        <Container size="wide">
          <Reveal className="flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-gold" />
            <span className="type-eyebrow text-gold-deep">Reach the service desk</span>
          </Reveal>

          <RevealGroup step={0.06} className="mt-12 grid gap-4 md:grid-cols-3">
            {CHANNELS.map((channel) => {
              const Icon = channel.icon;
              return (
                <RevealItem key={channel.label}>
                  <a
                    href={channel.href}
                    {...(channel.external
                      ? { target: "_blank", rel: "noreferrer noopener" }
                      : {})}
                    className="group flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-paper p-8 transition-[transform,box-shadow,border-color] duration-700 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-transparent hover:shadow-[var(--shadow-lifted)]"
                  >
                    <span className="flex items-start justify-between">
                      <span className="inline-flex size-11 items-center justify-center rounded-full bg-gold/12 text-gold-deep">
                        <Icon className="size-5" strokeWidth={1.5} aria-hidden />
                      </span>
                      <ArrowUpRight
                        className="size-4 text-ink-300 opacity-0 transition-all duration-500 group-hover:text-gold-deep group-hover:opacity-100"
                        aria-hidden
                      />
                    </span>
                    <h2 className="type-eyebrow mt-8 text-ink-300">{channel.label}</h2>
                    <p className="mt-2 font-display text-[1.375rem] font-light leading-tight text-ink">
                      {channel.detail}
                    </p>
                    <p className="mt-4 flex-1 text-[0.8125rem] leading-relaxed text-ink-400">
                      {channel.note}
                    </p>
                  </a>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </Container>
      </section>

      {/* What to have ready */}
      <section className="bg-paper-tint py-[clamp(5rem,10vw,9rem)]">
        <Container size="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal className="flex items-center gap-3">
                <span aria-hidden className="h-px w-8 bg-gold" />
                <span className="type-eyebrow text-gold-deep">Before you call</span>
              </Reveal>
              <TextReveal
                as="h2"
                lines={["Six things that", "save a site visit."]}
                delay={0.06}
                className="type-display mt-6 text-[length:var(--text-display-sm)] text-ink"
              />
              <Reveal delay={0.16}>
                <p className="mt-6 max-w-md text-[0.9375rem] leading-relaxed text-ink-400">
                  Have these to hand and we can usually tell you on the call whether it is
                  a setting, a network change or a genuine hardware fault.
                </p>
              </Reveal>
            </div>

            <RevealGroup step={0.05} className="lg:col-span-7">
              {PREPARE.map((item, index) => (
                <RevealItem
                  key={item}
                  className="flex items-start gap-5 border-b border-line py-5 first:border-t"
                >
                  <span className="type-eyebrow shrink-0 pt-1 text-ink-300">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[0.9375rem] leading-relaxed text-ink-600">
                    {item}
                  </span>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </Container>
      </section>

      {/* FAQs */}
      <section className="bg-paper py-[clamp(5rem,10vw,9rem)]">
        <Container size="default">
          <Reveal className="flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-gold" />
            <span className="type-eyebrow text-gold-deep">Support questions</span>
          </Reveal>
          <Reveal delay={0.1}>
            <Faq items={FAQS} className="mt-12" />
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-10 text-[0.875rem] leading-relaxed text-ink-400">
              Not under contract yet?{" "}
              <Link href="/services/amc" className="text-ink underline underline-offset-4">
                Annual Maintenance Contracts
              </Link>{" "}
              cover scheduled service and breakdown attendance, or you can{" "}
              <Link
                href="/services/maintenance"
                className="text-ink underline underline-offset-4"
              >
                book a call-basis visit
              </Link>
              .
            </p>
          </Reveal>
        </Container>
      </section>

      <CtaBand
        lines={["Still not resolved?", "Book an engineer."]}
        lede="Tell us the site and the fault. We will confirm what your contract covers and schedule attendance."
        primary={{ label: "Report a fault", href: "/contact?intent=support" }}
        secondary={{ label: "About AMC", href: "/services/amc" }}
      />
    </>
  );
}
