import {
  CalendarClock,
  LifeBuoy,
  Repeat,
  Settings,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  Wrench,
  ShieldCheck,
  Settings,
  CalendarClock,
  Repeat,
  LifeBuoy,
};

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? Wrench;
  return <Icon className={className} strokeWidth={1.4} aria-hidden />;
}
