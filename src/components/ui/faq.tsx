"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/motion";

export type FaqItem = { question: string; answer: string };

/**
 * Accordion built on native buttons with `aria-expanded` and a linked region —
 * a `<details>` element would be simpler but cannot animate its own height.
 * Closed answers stay in the DOM only while open, so the page has no hidden
 * duplicate text for crawlers to weigh.
 */
export function Faq({ items, className }: { items: FaqItem[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className={cn("border-t border-line", className)}>
      {items.map((item, index) => {
        const isOpen = open === index;

        return (
          <div key={item.question} className="border-b border-line">
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${index}`}
                id={`faq-trigger-${index}`}
                className="group flex w-full items-start justify-between gap-6 py-6 text-left"
              >
                <span className="font-display text-[1.375rem] font-light leading-snug text-ink transition-colors duration-300 group-hover:text-gold-deep">
                  {item.question}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "mt-1 inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-500 ease-[var(--ease-out-expo)]",
                    isOpen
                      ? "rotate-45 border-gold bg-gold text-ink"
                      : "text-ink-400 group-hover:border-line-strong",
                  )}
                >
                  <Plus className="size-4" />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="panel"
                  id={`faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${index}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE_OUT }}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl pb-7 pr-14 text-[0.9375rem] leading-[1.75] text-ink-400">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
