"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Check, X } from "lucide-react";
import { contact } from "@/content/site";
import { TOGGLE_WHATSAPP } from "./phone-bar";
import { WhatsAppGlyph } from "./whatsapp-glyph";
import { cn } from "@/lib/utils";

/**
 * WhatsApp button on every page. On phones the bottom bar has the button and
 * this is the sheet that rises above it. It opens a small panel where a few taps write
 * the message, starting from the page being read. The visitor sends it from
 * their own WhatsApp. Nothing is loaded from or sent to WhatsApp before that.
 */

const NEEDS = [
  { id: "quote", label: "A quote", about: "I would like a quote for", alone: "I would like a quote." },
  { id: "survey", label: "A survey", about: "I would like a survey for", alone: "I would like to arrange a survey." },
  { id: "repair", label: "A repair", about: "We have a fault with", alone: "We have a fault that needs a repair." },
  { id: "question", label: "A question", about: "I have a question about", alone: "I have a question." },
] as const;

const SYSTEMS: Record<string, string> = {
  cctv: "CCTV",
  "fire-safety": "Fire alarms",
  "access-control": "Door access",
  "gate-automation": "Gates",
  networking: "Networking",
  automation: "Automation",
  attendance: "Attendance",
  telecom: "Telephones",
};

/** "Open now" in Mumbai time, whatever the visitor's clock is set to. */
function openingStatus() {
  const mumbai = new Date(Date.now() + 5.5 * 60 * 60 * 1000);
  const day = mumbai.getUTCDay();
  const minutes = mumbai.getUTCHours() * 60 + mumbai.getUTCMinutes();
  if (day !== 0 && minutes >= 600 && minutes < 1110) return { open: true, text: "Office open until 18:30" };
  if (day !== 0 && minutes < 600) return { open: false, text: "Office opens today at 10:00" };
  return { open: false, text: `Office opens ${day >= 6 || day === 0 ? "Monday" : "tomorrow"} at 10:00` };
}

/** What the visitor is reading, so the message can start there. */
function pageContext(pathname: string) {
  const [section, slug] = pathname.split("/").filter(Boolean);
  if (!slug) return {};
  if (section === "solutions") return { system: slug in SYSTEMS ? slug : undefined };
  const title = document.querySelector("main h1")?.textContent?.trim().slice(0, 100);
  if (section === "industries") return { building: title };
  if (section === "products" || section === "services") return { subject: title };
  return {};
}

const chip =
  "inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-control border border-line-strong px-3 text-[0.9375rem] leading-snug transition-colors hover:border-whatsapp has-checked:border-whatsapp has-checked:bg-whatsapp-mist has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-navy";

export function WhatsAppButton() {
  const pathname = usePathname();
  // A new page is a new subject, so the panel starts again.
  return <Widget key={pathname} pathname={pathname} />;
}

function Widget({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const [need, setNeed] = useState<(typeof NEEDS)[number]["id"]>("quote");
  const [systems, setSystems] = useState<string[]>([]);
  const [page, setPage] = useState<{ subject?: string; building?: string }>({});
  const [about, setAbout] = useState(true);
  const [status, setStatus] = useState<ReturnType<typeof openingStatus> | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const opened = useRef(false);

  const toggle = () => {
    if (!open) {
      setStatus(openingStatus());
      if (!opened.current) {
        const { system, ...rest } = pageContext(pathname);
        setPage(rest);
        if (system) setSystems([system]);
        opened.current = true;
      }
    }
    setOpen(!open);
  };

  useEffect(() => {
    window.addEventListener(TOGGLE_WHATSAPP, toggle);
    return () => window.removeEventListener(TOGGLE_WHATSAPP, toggle);
  });

  useEffect(() => {
    if (!open) return;
    panelRef.current?.focus({ preventScroll: true });
    const outside = (event: PointerEvent) => {
      const target = event.target as Element;
      if (!rootRef.current?.contains(target) && !target.closest("[data-whatsapp]")) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
      if (document.activeElement !== buttonRef.current)
        document.querySelector<HTMLElement>("[data-whatsapp]")?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  const extra = page.subject ?? (page.building && `${page.building} building`);
  const chosen = NEEDS.find(({ id }) => id === need)!;
  const things = [
    ...(page.subject && about ? [page.subject] : []),
    ...Object.keys(SYSTEMS).filter((slug) => systems.includes(slug)).map((slug) => SYSTEMS[slug]),
  ];
  const message = [
    "Hello Saicom.",
    things.length ? `${chosen.about}: ${things.join(", ")}.` : chosen.alone,
    page.building && about && `Type of building: ${page.building}.`,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={rootRef}
      className={cn(
        "z-30 print:hidden md:fixed md:bottom-4 md:right-4 lg:right-8",
        // On a tablet it would cover the enquiry form, which has its own link.
        pathname === "/contact" && "md:max-lg:hidden",
      )}
    >
      {open && (
        <div className="fade-in fixed inset-0 z-30 bg-ink/50 md:hidden" onClick={() => setOpen(false)} aria-hidden />
      )}
      {open && (
        <div
          ref={panelRef}
          id="whatsapp-panel"
          role="dialog"
          aria-labelledby="whatsapp-title"
          tabIndex={-1}
          className="wa-panel z-30 overflow-y-auto overscroll-contain border-line-strong bg-paper shadow-[0_12px_32px_rgb(15_23_51/0.18)] outline-none max-md:fixed max-md:inset-x-0 max-md:bottom-[calc(4rem+env(safe-area-inset-bottom))] max-md:max-h-[calc(100dvh-9rem)] max-md:rounded-t-panel md:absolute md:bottom-full md:right-0 md:mb-3 md:max-h-[calc(100dvh-11rem)] md:w-96 md:rounded-panel md:border"
        >
          <div className="border-b px-5 py-4">
            <h2 id="whatsapp-title" className="text-lg leading-tight">
              Message us on WhatsApp
            </h2>
            {status && (
              <p className="mt-1 flex items-center gap-2 text-[0.9375rem] text-ink-2">
                <span
                  className={cn("size-2 rounded-full", status.open ? "bg-whatsapp" : "border border-ink-3")}
                  aria-hidden
                />
                {status.text}
              </p>
            )}
          </div>

          <div className="px-5 py-4">
            <fieldset>
              <legend className="font-medium">What do you need?</legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {NEEDS.map(({ id, label }) => (
                  <label key={id} className={chip}>
                    <input
                      type="radio"
                      name="whatsapp-need"
                      className="sr-only"
                      checked={need === id}
                      onChange={() => setNeed(id)}
                    />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-5">
              <legend className="font-medium">What is it about?</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {extra && (
                  <label className={chip}>
                    <input type="checkbox" className="sr-only" checked={about} onChange={() => setAbout(!about)} />
                    {about && <Check className="size-4 shrink-0 text-whatsapp" strokeWidth={2} aria-hidden />}
                    {extra}
                  </label>
                )}
                {Object.entries(SYSTEMS).map(([slug, label]) => {
                  const on = systems.includes(slug);
                  return (
                    <label key={slug} className={chip}>
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={on}
                        onChange={() => setSystems(on ? systems.filter((s) => s !== slug) : [...systems, slug])}
                      />
                      {on && <Check className="size-4 shrink-0 text-whatsapp" strokeWidth={2} aria-hidden />}
                      {label}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </div>

          <div className="sticky bottom-0 border-t bg-mist px-5 pb-5 pt-4">
            <p className="text-sm text-ink-2">Your message</p>
            <p
              key={message}
              className="fade-in mt-2 rounded-card rounded-br-[4px] bg-whatsapp-mist px-4 py-3 text-[0.9375rem] leading-relaxed [overflow-wrap:anywhere]"
            >
              {message}
            </p>
            <a
              href={`${contact.whatsappHref}?text=${encodeURIComponent(message)}`}
              target="_blank"
              rel="noreferrer noopener"
              onClick={() => setOpen(false)}
              className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-control bg-whatsapp px-5 font-medium text-white transition-colors hover:bg-whatsapp-hover active:translate-y-px"
            >
              <WhatsAppGlyph className="size-5" />
              Open WhatsApp
            </a>
          </div>
        </div>
      )}

      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls={open ? "whatsapp-panel" : undefined}
        aria-label={open ? "Close WhatsApp message" : "WhatsApp"}
        className="wa-button ml-auto hidden size-14 items-center justify-center gap-2 rounded-full bg-whatsapp text-white shadow-[0_4px_16px_rgb(15_23_51/0.24)] ring-1 ring-white/30 transition-colors hover:bg-whatsapp-hover md:flex lg:h-12 lg:w-auto lg:px-5"
      >
        <span className="relative grid size-7 place-items-center lg:size-6">
          <WhatsAppGlyph className="wa-glyph col-start-1 row-start-1 size-full" />
          <X className="wa-close col-start-1 row-start-1 size-full" strokeWidth={1.75} aria-hidden />
        </span>
        <span className="hidden font-medium lg:inline">{open ? "Close" : "WhatsApp"}</span>
      </button>
    </div>
  );
}
