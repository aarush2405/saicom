"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { contact } from "@/content/site";
import { departments } from "@/content/departments";
import { services } from "@/content/services";
import { solutions } from "@/content/solutions";
import { buttonStyles } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Enquiry form. There is no server endpoint: a valid form becomes a message the
 * visitor sends from their own WhatsApp or email, so nothing is stored here.
 *
 * If an endpoint is added later it must repeat every check below on the server
 * and add rate limiting. Checks in the browser protect nobody.
 */

const LIMITS = { name: 80, phone: 20, email: 120, location: 120, message: 1000 } as const;
type Field = keyof typeof LIMITS | "interest";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const EMPTY: Values = { name: "", phone: "", email: "", interest: "", location: "", message: "" };

/** Links may only choose from these. Any other value in the address is ignored. */
const INTERESTS = new Map<string, string>(
  [...solutions, ...services].map((item) => [item.slug, item.title]),
);
const DEPARTMENTS = new Map(departments.map(({ slug, title }) => [slug, title]));
const INTENTS = new Map([
  ["survey", "I would like to arrange a survey."],
  ["references", "Have you worked on a building like ours? "],
]);

/** Single line, no control or direction-changing characters, within the limit. */
const clean = (value: string, limit: number) =>
  value.replace(/[\p{Cc}\p{Cf}\s]+/gu, " ").trim().slice(0, limit);

function validate(values: Values) {
  const errors: Errors = {};
  if (clean(values.name, LIMITS.name).length < 2) errors.name = "Enter your name";
  const digits = values.phone.replace(/\D/g, "").length;
  if (!/^[0-9+\-\s()]+$/.test(values.phone.trim()) || digits < 8 || digits > 15)
    errors.phone = "Enter a phone number, like 98765 43210";
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "Check the email address, or leave it empty";
  if (clean(values.message, LIMITS.message).length < 10)
    errors.message = "Write a sentence about what you need";
  return errors;
}

function compose(values: Values) {
  const line = (label: string, field: keyof typeof LIMITS) => {
    const value = clean(values[field], LIMITS[field]);
    return value && `${label}: ${value}`;
  };
  const interest = INTERESTS.get(values.interest);
  return [
    "Enquiry from the website",
    line("Name", "name"),
    line("Phone", "phone"),
    line("Email", "email"),
    interest && `About: ${interest}`,
    line("Location", "location"),
    line("Message", "message"),
  ]
    .filter(Boolean)
    .join("\n");
}

export function EnquiryForm({ productNames }: { productNames: Record<string, string> }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const readyRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const interest = params.get("interest") ?? "";
    const product = params.get("product") ?? "";
    const department = params.get("department") ?? "";
    const text = Object.prototype.hasOwnProperty.call(productNames, product)
      ? `Please quote for: ${productNames[product]}. `
      : DEPARTMENTS.has(department)
        ? `Please quote for: ${DEPARTMENTS.get(department)}. `
        : INTENTS.get(params.get("intent") ?? "");
    setValues((current) => ({
      ...current,
      interest: INTERESTS.has(interest) ? interest : current.interest,
      message: current.message || text || "",
    }));
  }, [productNames]);

  useEffect(() => {
    if (message) readyRef.current?.focus();
  }, [message]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setMessage(compose(values));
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

  if (message) {
    return (
      <div className="rounded-card border p-5 sm:p-8">
        <h2 ref={readyRef} tabIndex={-1} className="text-section leading-tight outline-none">
          Now send it
        </h2>
        <p className="mt-2 text-ink-2">
          Your message is written but not sent yet. Choose an app, then press send there.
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
      <h2 className="text-section leading-tight tracking-[-0.015em]">Write to us</h2>
      <noscript>
        <p className="mt-3 text-red">
          This form needs JavaScript. Please call {contact.phone} or email {contact.email}.
        </p>
      </noscript>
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
      <div className="mt-6 rounded-control bg-mist p-4" aria-hidden>
        <p className="text-sm text-ink-2">Your message so far</p>
        <p className="mt-2 whitespace-pre-wrap text-[0.9375rem] leading-relaxed [overflow-wrap:anywhere]">
          {compose(values)}
        </p>
      </div>
      <button type="submit" className={cn(buttonStyles(), "mt-6 w-full sm:w-auto")}>
        Prepare message
      </button>
      <p className="mt-4 text-[0.9375rem] text-ink-2">
        You send it yourself in the next step. This website does not keep a copy. See our{" "}
        <Link href="/privacy" className="link">
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
