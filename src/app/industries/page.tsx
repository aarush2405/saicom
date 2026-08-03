import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/content/industries";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Security, surveillance and infrastructure specified for how each sector actually fails: healthcare, education, manufacturing, commercial, residential, retail, government, hospitality and data centres.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        lines={["Built for the buildings", "that cannot go dark."]}
        lede="A hospital, a plant and a data centre fail in completely different ways. We specify to the failure mode, not to a product list."
        breadcrumb={{ trail: [{ label: "Home", href: "/" }], current: "Industries" }}
        meta={[{ term: "Sectors served", detail: String(industries.length) }]}
      />

      <section className="bg-paper py-[clamp(5rem,10vw,9rem)]">
        <Container size="wide">
          <RevealGroup step={0.05} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, index) => (
              <RevealItem key={industry.slug}>
                <Link
                  href={`/industries/${industry.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-paper p-8 transition-[transform,box-shadow,border-color] duration-700 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-transparent hover:shadow-[var(--shadow-lifted)]"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(90% 70% at 12% 0%, rgba(198,161,91,0.16), transparent 62%)",
                    }}
                  />

                  <span className="relative flex items-center justify-between">
                    <span className="type-eyebrow text-ink-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <ArrowUpRight
                      className="size-5 -translate-x-1 translate-y-1 text-ink-300 opacity-0 transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-gold-deep group-hover:opacity-100"
                      aria-hidden
                    />
                  </span>

                  <h2 className="relative mt-10 font-display text-[2rem] font-light leading-none text-ink">
                    {industry.title}
                  </h2>
                  <p className="relative mt-4 flex-1 text-[0.875rem] leading-relaxed text-ink-400">
                    {industry.note}
                  </p>

                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
                  />
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      <CtaBand
        lines={["Every building is", "a different problem."]}
        lede="Tell us what yours has to protect and who has to move through it. The specification follows from that."
      />
    </>
  );
}
