import {
  Cctv,
  Clock,
  Fingerprint,
  Flame,
  Network,
  PhoneCall,
  ShieldCheck,
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  Cctv,
  Flame,
  Fingerprint,
  ShieldCheck,
  Network,
  SlidersHorizontal,
  Clock,
  PhoneCall,
};

export function SolutionIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? ShieldCheck;
  return <Icon className={className} strokeWidth={1.5} aria-hidden />;
}

/**
 * The plan symbol: each discipline keeps the same number and mark on the plan,
 * in lists and on its own page.
 */
export function PlanSymbol({
  number,
  icon,
  tone = "navy",
  className,
}: {
  number: number;
  icon: string;
  tone?: "navy" | "gold";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-10 shrink-0 items-center gap-2 rounded-control pl-3 pr-2.5 transition-colors",
        tone === "gold"
          ? "bg-gold text-navy-deep"
          : "bg-navy text-white group-hover:bg-gold group-hover:text-navy-deep",
        className,
      )}
    >
      <span className="font-mono text-sm">{number}</span>
      <SolutionIcon name={icon} className="size-5" />
    </span>
  );
}
