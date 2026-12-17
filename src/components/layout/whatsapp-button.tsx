"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Check, X } from "lucide-react";
import { contact } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * WhatsApp button on every page. It opens a small panel where a few taps write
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

function Glyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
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
    if (!open) return;
    panelRef.current?.focus({ preventScroll: true });
    const outside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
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
        "fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-30 print:hidden lg:bottom-4 lg:right-8",
        // On a phone it would cover the enquiry form, which has its own link.
        pathname === "/contact" && "max-lg:hidden",
      )}
    >
      {open && (
        <div
          ref={panelRef}
          id="whatsapp-panel"
          role="dialog"
          aria-labelledby="whatsapp-title"
          tabIndex={-1}
          className="wa-panel absolute bottom-full right-0 mb-3 max-h-[calc(100dvh-11rem)] w-[min(24rem,calc(100vw-2rem))] overflow-y-auto overscroll-contain rounded-panel border border-line-strong bg-paper shadow-[0_12px_32px_rgb(15_23_51/0.18)] outline-none"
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
              <Glyph className="size-5" />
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
        className="wa-button ml-auto flex size-14 items-center justify-center gap-2 rounded-full bg-whatsapp text-white shadow-[0_4px_16px_rgb(15_23_51/0.24)] ring-1 ring-white/30 transition-colors hover:bg-whatsapp-hover lg:h-12 lg:w-auto lg:px-5"
      >
        <span className="relative grid size-7 place-items-center lg:size-6">
          <Glyph className="wa-glyph col-start-1 row-start-1 size-full" />
          <X className="wa-close col-start-1 row-start-1 size-full" strokeWidth={1.75} aria-hidden />
        </span>
        <span className="hidden font-medium lg:inline">{open ? "Close" : "WhatsApp"}</span>
      </button>
    </div>
  );
}
