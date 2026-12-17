"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, Menu, Package, Phone } from "lucide-react";
import { contact } from "@/content/site";
import { WhatsAppGlyph } from "./whatsapp-glyph";
import { cn } from "@/lib/utils";

/** Sent by the bar, heard by the menu in the header and by the WhatsApp panel. */
export const OPEN_MENU = "saicom:menu";
export const TOGGLE_WHATSAPP = "saicom:whatsapp";

const item =
  "flex h-16 flex-col items-center justify-center gap-1 text-xs font-medium text-ink-2 transition-colors active:bg-mist-2 aria-[current]:text-navy";
const icon = { className: "size-6", strokeWidth: 1.5, "aria-hidden": true } as const;

/** Phones only: the five things people come for, within reach of a thumb. */
export function PhoneBar() {
  const pathname = usePathname();
  const send = (name: string) => window.dispatchEvent(new Event(name));
  const tab = (href: string, label: string, Icon: typeof House, current: boolean) => (
    <Link href={href} aria-current={current ? "page" : undefined} className={cn(item, "relative")}>
      {current && <span className="absolute inset-x-5 top-0 h-0.5 bg-red" aria-hidden />}
      <Icon {...icon} />
      {label}
    </Link>
  );
  return (
    <nav
      aria-label="Quick links"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t bg-paper pb-[env(safe-area-inset-bottom)] md:hidden print:hidden"
    >
      {tab("/", "Home", House, pathname === "/")}
      {tab("/products", "Products", Package, pathname.startsWith("/products"))}
      <a href={contact.phoneHref} className={item}>
        <Phone {...icon} />
        Call
      </a>
      <button
        type="button"
        data-whatsapp
        aria-haspopup="dialog"
        onClick={() => send(TOGGLE_WHATSAPP)}
        className={cn(item, "text-whatsapp")}
      >
        <WhatsAppGlyph className="size-6" />
        WhatsApp
      </button>
      <button type="button" aria-haspopup="dialog" onClick={() => send(OPEN_MENU)} className={item}>
        <Menu {...icon} />
        Menu
      </button>
    </nav>
  );
}
