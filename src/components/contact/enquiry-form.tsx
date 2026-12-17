"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { contact } from "@/content/site";
import { departments } from "@/content/departments";
import { industries } from "@/content/industries";
import { brands } from "@/content/partners";
import { services } from "@/content/services";
import { solutions } from "@/content/solutions";
import { buttonStyles } from "@/components/ui/button";
import { formatTerabytes, inRange, RECORDING, terabytes } from "@/lib/enquiry";
import { compose, EMPTY, INTERESTS, LIMITS, validate, type Errors, type Field } from "@/lib/enquiry-message";
import { cn } from "@/lib/utils";

/**
 * Enquiry form. It posts to /api/enquiry, which repeats every check and emails
 * Saicom. If that fails, the visitor can send the same message from their own
 * WhatsApp or email.
 */

const DEPARTMENTS = new Map(departments.map(({ slug, title }) => [slug, title]));
const BRANDS = new Map(brands.map(({ slug, name }) => [slug, name]));
const BUILDINGS = new Map(industries.map(({ slug, title }) => [slug, title]));
const INTENTS = new Map([
  ["survey", "I would like to arrange a survey."],
  ["references", "Have you worked on a building like ours? "],
]);

/** The start of a message, from what was chosen on the page before. */
function opening(params: URLSearchParams, productNames: Record<string, string>) {
  const get = (key: string) => params.get(key) ?? "";
  const product = get("product");
  const subject = Object.prototype.hasOwnProperty.call(productNames, product)
    ? productNames[product]
    : (DEPARTMENTS.get(get("department")) ?? (BRANDS.has(get("brand")) ? `${BRANDS.get(get("brand"))} products` : undefined));
  if (subject) return { text: `Please quote for: ${subject}. ` };

  const cameras = inRange(params.get("cameras"), RECORDING.cameras);
  const days = inRange(params.get("days"), RECORDING.days);
  const hours = inRange(params.get("hours"), RECORDING.hours);
  if (cameras && days && hours) {
    const size = formatTerabytes(terabytes(cameras, days, hours));
    return {
      text: `Please quote for recording ${cameras} ${cameras === 1 ? "camera" : "cameras"}, ${hours} ${hours === 1 ? "hour" : "hours"} a day, kept for ${days} days (about ${size}). `,
      interest: "cctv",
    };
  }

  const building = BUILDINGS.get(get("building"));
  if (building) {
    const systems = [...new Set(get("systems").split(","))].filter((slug) => solutions.some((s) => s.slug === slug));
    const names = systems.map((slug) => INTERESTS.get(slug));
    return {
      text: `I would like to arrange a survey. Type of building: ${building}.${names.length ? ` Systems: ${names.join(", ")}.` : ""} `,
      interest: systems.length === 1 ? systems[0] : undefined,
      survey: true,
    };
  }
  return { text: INTENTS.get(get("intent")), survey: get("intent") === "survey" };
}

export function EnquiryForm({ productNames }: { productNames: Record<string, string> }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState<string | null>(null);
  const [status, setStatus] = useState<"writing" | "sending" | "sent">("writing");
  const [survey, setSurvey] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const readyRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const interest = params.get("interest") ?? "";
    const start = opening(params, productNames);
    setSurvey(Boolean(start.survey));
    setValues((current) => ({
      ...current,
      interest: INTERESTS.has(interest) ? interest : (start.interest ?? current.interest),
      message: current.message || start.text || "",
    }));
  }, [productNames]);

  useEffect(() => {
    if (message || status === "sent") readyRef.current?.focus();
  }, [message, status]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const extra = new FormData(event.currentTarget).get("extra");
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    const sent = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, extra }),
      signal: AbortSignal.timeout(30_000),
    }).then(
      (response) => response.ok,
      () => false,
    );
    setStatus(sent ? "sent" : "writing");
    if (!sent) setMessage(compose(values));
  };

  /** Shared by every control, so labels, limits and errors stay wired up. */
  const bind = (field: Field) => ({
    id: `enquiry-${field}`,
    name: field,
    value: values[field],
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `enquiry-${field}-error` : undefined,
    className: cn(
      "mt-1.5 block min-h-12 w-full rounded-control border bg-paper px-4 py-2.5 text-base",
      errors[field] ? "border-red" : "border-line-strong focus:border-navy",
    ),
    onChange: (event: { target: { value: string } }) => {
      setValues({ ...values, [field]: event.target.value });
      if (errors[field]) setErrors({ ...errors, [field]: undefined });
    },
  });
  const label = (field: Field, text: string, optional = false) => (
    <label htmlFor={`enquiry-${field}`} className="font-medium">
      {text}
      {optional && <span className="font-normal text-ink-2"> (optional)</span>}
    </label>
  );
  const error = (field: Field) =>
    errors[field] && (
      <p id={`enquiry-${field}-error`} className="mt-1.5 text-[0.9375rem] text-red">
        {errors[field]}
      </p>
    );

  if (status === "sent") {
    return (
      <div className="rounded-card border p-5 sm:p-8">
        <h2 ref={readyRef} tabIndex={-1} className="text-section leading-tight outline-none">
          Enquiry sent
        </h2>
        <p className="mt-2 text-ink-2">
          Thank you. We will reply on {values.phone.trim()}
          {values.email.trim() && ` or ${values.email.trim()}`}. If it is urgent, call{" "}
          <a href={contact.phoneHref} className="link">
            {contact.phone}
          </a>
          .
        </p>
        <p className="mt-5 whitespace-pre-wrap rounded-control bg-mist p-4 [overflow-wrap:anywhere]">
          {compose(values)}
        </p>
        <button
          type="button"
          onClick={() => {
            setValues({ ...values, interest: "", message: "" });
            setStatus("writing");
          }}
          className="link mt-3 min-h-12"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  if (message) {
    return (
      <div className="rounded-card border p-5 sm:p-8">
        <h2 ref={readyRef} tabIndex={-1} className="text-section leading-tight outline-none">
          Please send it yourself
        </h2>
        <p className="mt-2 text-ink-2">
          We could not confirm that your enquiry was sent from this page. Your message is ready below. Choose an app, then press send there.
        </p>
        <p className="mt-5 whitespace-pre-wrap rounded-control bg-mist p-4 [overflow-wrap:anywhere]">
          {message}
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={`${contact.whatsappHref}?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noreferrer noopener"
            className={buttonStyles()}
          >
            <MessageCircle className="size-5" strokeWidth={1.5} aria-hidden />
            Open WhatsApp
          </a>
          <a
            href={`mailto:${contact.email}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(message)}`}
            className={buttonStyles({ variant: "outline" })}
          >
            <Mail className="size-5" strokeWidth={1.5} aria-hidden />
            Open email
          </a>
          <button type="button" onClick={() => setMessage(null)} className="link min-h-12 px-3">
            Edit
          </button>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="rounded-card border p-5 sm:p-8">
      <h2 className="text-section leading-tight tracking-[-0.015em]">{survey ? "Request a survey" : "Write to us"}</h2>
      <noscript>
        <p className="mt-3 text-red">
          This form needs JavaScript. Please call {contact.phone} or email {contact.email}.
        </p>
      </noscript>
      {/* Left empty by people. The server refuses an enquiry that fills it. */}
      <div className="hidden" aria-hidden>
        <input type="text" name="extra" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          {label("name", "Name")}
          <input type="text" autoComplete="name" required maxLength={LIMITS.name} {...bind("name")} />
          {error("name")}
        </div>
        <div>
          {label("phone", "Phone")}
          <input type="tel" autoComplete="tel" required maxLength={LIMITS.phone} {...bind("phone")} />
          {error("phone")}
        </div>
        <div>
          {label("email", "Email", true)}
          <input type="email" autoComplete="email" maxLength={LIMITS.email} {...bind("email")} />
          {error("email")}
        </div>
        <div>
          {label("location", "Area or address", true)}
          <input
            type="text"
            autoComplete="street-address"
            maxLength={LIMITS.location}
            {...bind("location")}
          />
        </div>
        <div className="sm:col-span-2">
          {label("interest", "What is it about?", true)}
          <select {...bind("interest")}>
            <option value="">Not sure yet</option>
            <optgroup label="Systems">
              {solutions.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.title}
                </option>
              ))}
            </optgroup>
            <optgroup label="Services">
              {services.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.title}
                </option>
              ))}
            </optgroup>
          </select>
        </div>
        <div className="sm:col-span-2">
          {label("message", "Message")}
          <textarea rows={5} required maxLength={LIMITS.message} {...bind("message")} />
          {error("message")}
        </div>
      </div>
      <div className="mt-6 rounded-control bg-mist p-4 max-md:hidden" aria-hidden>
        <p className="text-sm text-ink-2">Your message so far</p>
        <p className="mt-2 whitespace-pre-wrap text-[0.9375rem] leading-relaxed [overflow-wrap:anywhere]">
          {compose(values)}
        </p>
      </div>
      <button
        type="submit"
        aria-disabled={status === "sending"}
        className={cn(buttonStyles(), "mt-6 w-full sm:w-auto aria-disabled:opacity-60")}
      >
        {status === "sending" ? "Sending" : "Send enquiry"}
      </button>
      <p className="mt-4 text-[0.9375rem] text-ink-2">
        Your details go to our email inbox. We use them to answer you. See our{" "}
        <Link href="/privacy" className="link">
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
