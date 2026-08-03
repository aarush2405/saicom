import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { Breadcrumb, type Crumb } from "@/components/ui/breadcrumb";
import { TextReveal } from "@/components/motion/text-reveal";
import { Reveal } from "@/components/motion/reveal";

type PageHeroProps = {
  eyebrow: string;
  /** One entry per visual line — breaks are art-directed. */
  lines: React.ReactNode[];
  lede?: string;
  breadcrumb?: { trail: Crumb[]; current: string };
  /** Small key/value pairs under the lede. */
  meta?: { term: string; detail: string }[];
  children?: React.ReactNode;
  className?: string;
};

/**
 * Standard interior-page opener: ink ground, gold horizon, masked headline.
 * Every route below the homepage uses this so the site has one front door.
 */
export function PageHero({
  eyebrow,
  lines,
  lede,
  breadcrumb,
  meta,
  children,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-ink pb-20 pt-32 text-white lg:pb-24 lg:pt-44",
        className,
      )}
    >
      <div
        aria-hidden
        className="grain pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 18% 100%, rgba(198,161,91,0.24), transparent 62%), radial-gradient(45% 40% at 88% 0%, rgba(120,140,175,0.16), transparent 68%)",
        }}
      />

      <Container size="wide" className="relative">
        {breadcrumb && (
          <Reveal>
            <Breadcrumb {...breadcrumb} invert />
          </Reveal>
        )}

        <Reveal className={cn("flex items-center gap-3", breadcrumb && "mt-8")}>
          <span aria-hidden className="h-px w-8 bg-gold" />
          <span className="type-eyebrow text-gold-bright">{eyebrow}</span>
        </Reveal>

        <TextReveal
          as="h1"
          immediate
          delay={0.15}
          lines={lines}
          className="type-display mt-7 max-w-5xl text-[length:var(--text-display-lg)] text-white"
        />

        {lede && (
          <Reveal delay={0.3}>
            <p className="type-lede mt-8 max-w-2xl text-white/60">{lede}</p>
          </Reveal>
        )}

        {meta && meta.length > 0 && (
          <Reveal delay={0.4}>
            <dl className="mt-14 flex flex-wrap gap-x-14 gap-y-8 border-t border-line-invert pt-8">
              {meta.map((item) => (
                <div key={item.term}>
                  <dt className="type-eyebrow text-white/35">{item.term}</dt>
                  <dd className="nums-tabular mt-2 font-display text-3xl font-light text-white">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}

        {children}
      </Container>
    </section>
  );
}
