"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, MessageCircle, Phone, Search, X } from "lucide-react";
import { contact, navigation, type NavGroup } from "@/content/site";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { OPEN_MENU } from "./phone-bar";
import { cn } from "@/lib/utils";

const iconButton =
  "inline-flex size-12 items-center justify-center rounded-control text-ink transition-colors hover:bg-mist";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    setOpen(null);
    menuRef.current?.close();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpen(null);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      navRef.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
      setOpen(null);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  /** The menu is modal, so the page behind it should not scroll. */
  const showMenu = () => {
    menuRef.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  useEffect(() => {
    window.addEventListener(OPEN_MENU, showMenu);
    return () => window.removeEventListener(OPEN_MENU, showMenu);
  }, []);
  const closeMenu = () => menuRef.current?.close();
  const isCurrent = (group: NavGroup) =>
    pathname === group.href || pathname.startsWith(`${group.href}/`);

  return (
    <header className="sticky top-0 z-40 border-b bg-paper">
      <Container className="flex h-14 items-center justify-between gap-4 md:h-16 lg:h-18">
        <Link href="/" aria-label="Saicom Technologies, home" className="rounded-control">
          <Logo />
        </Link>

        <nav ref={navRef} aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center">
            {navigation.map((group) => {
              const current = isCurrent(group);
              const itemClass = cn(
                "relative inline-flex h-12 items-center gap-1 rounded-control px-3 text-[0.9375rem] font-medium transition-colors hover:bg-mist",
                current &&
                  "text-navy after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:bg-red",
              );
              if (!group.children) {
                return (
                  <li key={group.href}>
                    <Link href={group.href} aria-current={current ? "page" : undefined} className={itemClass}>
                      {group.label}
                    </Link>
                  </li>
                );
              }
              const expanded = open === group.label;
              const id = `nav-${group.label.toLowerCase()}`;
              const children = group.children.filter((child) => child.href !== group.href);
              return (
                <li key={group.href} className="relative">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={id}
                    onClick={() => setOpen(expanded ? null : group.label)}
                    className={itemClass}
                  >
                    {group.label}
                    <ChevronDown
                      className={cn("size-4 text-ink-3 transition-transform", expanded && "rotate-180")}
                      strokeWidth={1.5}
                      aria-hidden
                    />
                  </button>
                  <div
                    id={id}
                    hidden={!expanded}
                    className="fade-in absolute left-0 top-full mt-2 w-88 rounded-card border bg-paper p-2 shadow-[0_12px_32px_-12px_rgb(15_23_51/0.25)]"
                  >
                    <Link
                      href={group.href}
                      onClick={() => setOpen(null)}
                      className="flex min-h-11 items-center rounded-control px-3 font-medium text-navy hover:bg-mist"
                    >
                      All {group.label.toLowerCase()}
                    </Link>
                    <ul className="mt-1 border-t pt-1">
                      {children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={() => setOpen(null)}
                            aria-current={pathname === child.href ? "page" : undefined}
                            className="flex min-h-11 flex-col justify-center rounded-control px-3 py-1.5 leading-snug hover:bg-mist"
                          >
                            {child.label}
                            {child.description && (
                              <span className="text-sm text-ink-2">{child.description}</span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1 lg:gap-4">
          <a
            href={contact.phoneHref}
            className="hidden min-h-12 items-center font-medium tabular-nums hover:text-navy xl:inline-flex"
          >
            {contact.phone}
          </a>
          <ButtonLink href="/contact" className="hidden lg:inline-flex">
            Contact us
          </ButtonLink>
          {/* On phones calling and the menu are in the bar at the bottom. */}
          <Link href="/products#catalogue-search" aria-label="Search the catalogue" className={cn(iconButton, "-mr-3 md:hidden")}>
            <Search className="size-5" strokeWidth={1.5} aria-hidden />
          </Link>
          <a href={contact.phoneHref} aria-label={`Call ${contact.phone}`} className={cn(iconButton, "max-md:hidden lg:hidden")}>
            <Phone className="size-5" strokeWidth={1.5} aria-hidden />
          </a>
          <button type="button" onClick={showMenu} aria-label="Open menu" aria-haspopup="dialog" className={cn(iconButton, "max-md:hidden lg:hidden")}>
            <Menu className="size-6" strokeWidth={1.5} aria-hidden />
          </button>
        </div>
      </Container>

      <dialog
        ref={menuRef}
        aria-label="Menu"
        onClose={() => {
          document.documentElement.style.overflow = "";
        }}
        className="menu fixed inset-0 m-0 h-dvh w-full bg-paper text-ink"
      >
        <div className="flex h-full flex-col">
          <div className="flex h-16 shrink-0 items-center justify-between border-b px-5 sm:px-8">
            <Logo />
            <button type="button" onClick={closeMenu} aria-label="Close menu" className={iconButton}>
              <X className="size-6" strokeWidth={1.5} aria-hidden />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain px-5 pb-6 sm:px-8">
            {navigation.map((group) =>
              group.children ? (
                <details key={group.href} name="mobile-menu" className="group border-b">
                  <summary className="flex min-h-14 items-center justify-between text-lg font-medium">
                    {group.label}
                    <ChevronDown
                      className="size-5 text-ink-3 transition-transform group-open:rotate-180"
                      strokeWidth={1.5}
                      aria-hidden
                    />
                  </summary>
                  <ul className="pb-3">
                    {[
                      { label: `All ${group.label.toLowerCase()}`, href: group.href },
                      ...group.children.filter((child) => child.href !== group.href),
                    ].map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          onClick={closeMenu}
                          aria-current={pathname === child.href ? "page" : undefined}
                          className="flex min-h-12 items-center rounded-control px-3 text-ink-2 aria-[current]:bg-mist aria-[current]:text-navy"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : (
                <Link
                  key={group.href}
                  href={group.href}
                  onClick={closeMenu}
                  className="flex min-h-14 items-center border-b text-lg font-medium"
                >
                  {group.label}
                </Link>
              ),
            )}
            <Link
              href="/contact"
              onClick={closeMenu}
              className="flex min-h-14 items-center border-b text-lg font-medium"
            >
              Contact
            </Link>
          </nav>

          <div className="grid shrink-0 grid-cols-2 gap-3 border-t px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:px-8">
            <ButtonLink href={contact.phoneHref}>
              <Phone className="size-5" strokeWidth={1.5} aria-hidden />
              Call
            </ButtonLink>
            <ButtonLink href={contact.whatsappHref} variant="outline">
              <MessageCircle className="size-5" strokeWidth={1.5} aria-hidden />
              WhatsApp
            </ButtonLink>
          </div>
        </div>
      </dialog>
    </header>
  );
}
