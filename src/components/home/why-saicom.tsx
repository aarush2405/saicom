import { stats } from "@/content/company";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Counter } from "@/components/motion/counter";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";

export function WhySaicom() {
  return (
    <section
      className="bg-paper-tint py-[clamp(6rem,12vw,11rem)]"
      aria-labelledby="why-heading"
    >
      <Container size="wide">
        <SectionHeading
          eyebrow="Why Saicom"
          lines={["Scale you can", "check."]}
          lede="Sales professionals who specify rather than push, backed by our own engineers and technicians — not a subcontracted service chain."
          align="center"
          className="mx-auto max-w-2xl"
        />

        <h2 id="why-heading" className="sr-only">
          Why Saicom
        </h2>

        <RevealGroup
          step={0.07}
          className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-3"
        >
          {stats.map((stat) => (
            <RevealItem
              key={stat.label}
              className="group relative bg-paper px-6 py-12 text-center transition-colors duration-500 hover:bg-paper lg:px-8 lg:py-16"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(80% 70% at 50% 0%, rgba(198,161,91,0.14), transparent 65%)",
                }}
              />
              <p className="relative type-display nums-tabular text-[clamp(2.75rem,5.5vw,4.5rem)] text-ink">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="relative type-eyebrow mt-4 text-ink-400">{stat.label}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
