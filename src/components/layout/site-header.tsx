"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/motion";
import { contact, navigation } from "@/content/site";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";

/**
 * Sits over the hero as a transparent bar, then condenses into a solid,
 * blurred bar once the hero is behind you.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // A locked body behind the open drawer; restored on close either way.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMobileOpen(false);
      setOpenGroup(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const inverted = !scrolled && !mobileOpen;

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.7, ease: EASE_OUT }}
        onMouseLeave={() => setOpenGroup(null)}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500",
          scrolled
            ? "border-b border-line bg-white/85 backdrop-blur-xl"
            : "bg-transparent",
        )}
      >
        <Container size="wide">
          <div
            className={cn(
              "flex items-center justify-between transition-[height] duration-500",
              scrolled ? "h-16" : "h-20 lg:h-24",
            )}
          >
            <Link href="/" className="shrink-0" aria-label="Saicom Technologies, home">
              <Logo invert={inverted} />
            </Link>

            {/* Desktop navigation */}
            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {navigation.map((group) => (
                  <li key={group.label}>
                    <Link
                      href={group.href}
                      onMouseEnter={() => setOpenGroup(group.children ? group.label : null)}
                      onFocus={() => setOpenGroup(group.children ? group.label : null)}
                      aria-expanded={group.children ? openGroup === group.label : undefined}
                      className={cn(
                        "relative inline-flex items-center rounded-full px-4 py-2 text-[0.8125rem] font-medium tracking-[-0.005em] transition-colors duration-300",
                        inverted
                          ? "text-white/80 hover:text-white"
                          : "text-ink-600 hover:text-ink",
                      )}
                    >
                      {group.label}
                      {openGroup === group.label && (
                        <motion.span
                          layoutId="nav-pill"
                          transition={{ duration: 0.4, ease: EASE_OUT }}
                          className={cn(
                            "absolute inset-0 -z-10 rounded-full",
                            inverted ? "bg-white/10" : "bg-paper-tint",
                          )}
                        />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={contact.phoneHref}
                className={cn(
                  "hidden items-center gap-2 rounded-full px-4 py-2 text-[0.8125rem] font-medium transition-colors duration-300 xl:inline-flex",
                  inverted ? "text-white/70 hover:text-white" : "text-ink-400 hover:text-ink",
                )}
              >
                <Phone className="size-3.5" aria-hidden />
                {contact.phone}
              </a>

              <ButtonLink
                href="/contact"
                size="sm"
                variant={inverted ? "outline-invert" : "primary"}
                className="hidden sm:inline-flex"
              >
                Book Consultation
                <ArrowUpRight
                  className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </ButtonLink>

              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                className={cn(
                  "inline-flex size-10 items-center justify-center rounded-full transition-colors lg:hidden",
                  inverted ? "text-white hover:bg-white/10" : "text-ink hover:bg-paper-tint",
                )}
              >
                <Menu className="size-5" />
              </button>
            </div>
          </div>
        </Container>

        {/* Desktop mega menu */}
        <AnimatePresence>
          {openGroup && (
            <motion.div
              key={openGroup}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
              className="absolute inset-x-0 top-full hidden border-b border-line bg-white/95 backdrop-blur-xl lg:block"
            >
              <Container size="wide">
                <div className="grid grid-cols-2 gap-x-10 gap-y-1 py-10 xl:grid-cols-4">
                  {navigation
                    .find((g) => g.label === openGroup)
                    ?.children?.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="group/item rounded-xl px-4 py-3 transition-colors duration-300 hover:bg-paper-tint"
                      >
                        <span className="flex items-center justify-between gap-3">
                          <span className="text-[0.9375rem] font-medium text-ink">
                            {child.label}
                          </span>
                          <ArrowUpRight
                            className="size-4 text-ink-300 opacity-0 transition-all duration-300 group-hover/item:text-gold-deep group-hover/item:opacity-100"
                            aria-hidden
                          />
                        </span>
                        {child.description && (
                          <span className="mt-1 block text-[0.8125rem] leading-relaxed text-ink-400">
                            {child.description}
                          </span>
                        )}
                      </Link>
                    ))}
                </div>
              </Container>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-nav"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
          className="fixed inset-0 z-[60] bg-ink lg:hidden"
        >
          <div className="flex h-20 items-center justify-between px-6 sm:px-8">
            <Logo invert />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="inline-flex size-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
            >
              <X className="size-5" />
            </button>
          </div>

          <nav
            aria-label="Mobile"
            className="h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain px-6 pb-16 sm:px-8"
          >
            <ul className="divide-y divide-white/10">
              {navigation.map((group, index) => (
                <motion.li
                  key={group.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.06 * index, ease: EASE_OUT }}
                  className="py-5"
                >
                  <Link
                    href={group.href}
                    onClick={onClose}
                    className="type-display block text-[2rem] text-white"
                  >
                    {group.label}
                  </Link>
                  {group.children && (
                    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                      {group.children.slice(0, 6).map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={onClose}
                            className="text-[0.8125rem] text-white/50 transition-colors hover:text-gold-bright"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-3">
              <ButtonLink href="/contact" variant="gold" size="lg" onClick={onClose}>
                Book Consultation
              </ButtonLink>
              <a
                href={contact.phoneHref}
                className="inline-flex items-center gap-2 py-2 text-sm text-white/60"
              >
                <Phone className="size-4" aria-hidden />
                {contact.phone}
              </a>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
