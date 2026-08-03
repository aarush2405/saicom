import {
  Cctv,
  Clock,
  Fingerprint,
  Flame,
  Network,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

/**
 * Explicit map rather than a dynamic import, so tree-shaking still works and
 * a typo in the content file falls back to a sensible mark instead of crashing.
 */
const icons: Record<string, LucideIcon> = {
  Cctv,
  Flame,
  Fingerprint,
  ShieldCheck,
  Network,
  Sparkles,
  Clock,
  PhoneCall,
};

export function SolutionIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = icons[name] ?? ShieldCheck;
  return <Icon className={className} strokeWidth={1.4} aria-hidden />;
}
