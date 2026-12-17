import { cn } from "@/lib/utils";
import { Container } from "./container";

export function Section({
  tone = "paper",
  title,
  lede,
  action,
  id,
  className,
  children,
}: {
  tone?: "paper" | "mist";
  title?: string;
  lede?: React.ReactNode;
  action?: React.ReactNode;
  id?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn("py-10 md:py-14 lg:py-20", tone === "mist" && "bg-mist", className)}
    >
      <Container>
        {title && (
          <div className="mb-6 flex flex-col gap-4 md:mb-8 lg:mb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div className="max-w-2xl">
              <h2 className="text-section leading-tight tracking-[-0.015em]">{title}</h2>
              {lede && <p className="mt-2 text-ink-2 md:mt-3">{lede}</p>}
            </div>
            {action && <div className="shrink-0">{action}</div>}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
