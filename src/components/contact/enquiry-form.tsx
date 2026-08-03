"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { contact } from "@/content/site";
import { solutions } from "@/content/solutions";

/**
 * Enquiry form.
 *
 * There is no server endpoint yet, so rather than pretend to submit, a valid
 * form composes the enquiry and hands it to WhatsApp or email — both of which
 * the business already monitors. Nothing is silently dropped.
 *
 * TODO(client): when a mail service and CRM are chosen, replace `onSubmit` with
 * a server action. The PRD (§24) also requires reCAPTCHA and rate limiting on
 * that endpoint; the honeypot below is a first line, not a substitute.
 */

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  organisation: z.string().optional(),
  phone: z
    .string()
    .min(8, "Please enter a contactable phone number")
    .regex(/^[0-9+\-\s()]+$/, "Digits, spaces and + only"),
  email: z.string().email("Please enter a valid email address"),
  interest: z.string().min(1, "Please choose one"),
  location: z.string().optional(),
  message: z.string().min(10, "A sentence or two about the site helps us prepare"),
  /** Honeypot — real users never see this, bots fill it. */
  website: z.string().max(0).optional(),
});

type FormValues = z.infer<typeof schema>;

const INTERESTS = [
  ...solutions.map((s) => s.title),
  "Annual Maintenance Contract",
  "Rental",
  "Buyback / Exchange",
  "Something else",
];

export function EnquiryForm({ defaultInterest }: { defaultInterest?: string }) {
  const [composed, setComposed] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { interest: defaultInterest ?? "" },
  });

  const compose = (values: FormValues) =>
    [
      `Enquiry from ${values.name}`,
      values.organisation && `Organisation: ${values.organisation}`,
      `Phone: ${values.phone}`,
      `Email: ${values.email}`,
      `Interest: ${values.interest}`,
      values.location && `Site location: ${values.location}`,
      "",
      values.message,
    ]
      .filter(Boolean)
      .join("\n");

  const onSubmit = (values: FormValues) => {
    if (values.website) return; // Honeypot tripped.
    setComposed(compose(values));
  };

  if (composed) {
    return (
      <div className="rounded-[var(--radius-card)] border border-line bg-paper p-8 lg:p-10">
        <h3 className="font-display text-[1.75rem] font-light text-ink">
          Your enquiry is ready to send.
        </h3>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-400">
          Choose how you would like it to reach us. Both go to the same team, and
          WhatsApp is usually answered fastest.
        </p>

        <pre className="mt-7 max-h-56 overflow-auto whitespace-pre-wrap rounded-xl border border-line bg-paper-tint p-5 font-sans text-[0.8125rem] leading-relaxed text-ink-600">
          {composed}
        </pre>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={`${contact.whatsappHref}?text=${encodeURIComponent(composed)}`}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex h-13 items-center gap-2.5 rounded-full bg-gold px-7 py-4 text-[0.9375rem] font-medium text-ink transition-colors duration-500 hover:bg-gold-bright"
          >
            <MessageCircle className="size-4" aria-hidden />
            Send on WhatsApp
          </a>
          <a
            href={`mailto:${contact.email}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(composed)}`}
            className="group inline-flex items-center gap-2.5 rounded-full border border-line-strong px-7 py-4 text-[0.9375rem] font-medium text-ink transition-colors duration-500 hover:border-ink hover:bg-ink hover:text-white"
          >
            <Mail className="size-4" aria-hidden />
            Send by email
          </a>
          <button
            type="button"
            onClick={() => setComposed(null)}
            className="inline-flex items-center px-5 py-4 text-[0.875rem] font-medium text-ink-400 transition-colors hover:text-ink"
          >
            Edit details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-[var(--radius-card)] border border-line bg-paper p-8 lg:p-10"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" error={errors.name?.message} required>
          <input
            {...register("name")}
            type="text"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            className={inputClass(Boolean(errors.name))}
          />
        </Field>

        <Field label="Organisation" error={errors.organisation?.message}>
          <input
            {...register("organisation")}
            type="text"
            autoComplete="organization"
            className={inputClass(false)}
          />
        </Field>

        <Field label="Phone" error={errors.phone?.message} required>
          <input
            {...register("phone")}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            className={inputClass(Boolean(errors.phone))}
          />
        </Field>

        <Field label="Email" error={errors.email?.message} required>
          <input
            {...register("email")}
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            className={inputClass(Boolean(errors.email))}
          />
        </Field>

        <Field label="Interested in" error={errors.interest?.message} required>
          <select
            {...register("interest")}
            aria-invalid={Boolean(errors.interest)}
            className={cn(inputClass(Boolean(errors.interest)), "appearance-none pr-10")}
          >
            <option value="">Choose one…</option>
            {INTERESTS.map((interest) => (
              <option key={interest} value={interest}>
                {interest}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Site location" error={errors.location?.message}>
          <input
            {...register("location")}
            type="text"
            placeholder="City or area"
            className={inputClass(false)}
          />
        </Field>
      </div>

      <div className="mt-6">
        <Field label="About the site" error={errors.message?.message} required>
          <textarea
            {...register("message")}
            rows={5}
            placeholder="What has to be protected, roughly how large the premises are, and anything already installed."
            aria-invalid={Boolean(errors.message)}
            className={cn(inputClass(Boolean(errors.message)), "resize-y")}
          />
        </Field>
      </div>

      {/* Honeypot. Hidden from users and assistive tech, visible to bots. */}
      <div className="absolute left-[-9999px]" aria-hidden>
        <label htmlFor="website">Website</label>
        <input {...register("website")} id="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="group mt-8 inline-flex h-14 items-center gap-2.5 rounded-full bg-ink px-9 text-[0.9375rem] font-medium text-white transition-all duration-500 ease-[var(--ease-out-expo)] hover:bg-ink-700 hover:shadow-[var(--shadow-lifted)] active:scale-[0.98] disabled:opacity-50"
      >
        Prepare enquiry
        <ArrowRight
          className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1"
          aria-hidden
        />
      </button>

      <p className="mt-5 text-[0.75rem] leading-relaxed text-ink-400">
        We use your details only to respond to this enquiry. See our{" "}
        <a href="/privacy" className="text-ink underline underline-offset-2">
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}

function inputClass(hasError: boolean) {
  return cn(
    "w-full rounded-xl border bg-paper px-4 py-3 text-[0.9375rem] text-ink",
    "transition-colors duration-300 placeholder:text-ink-300",
    "focus:border-gold focus:outline-none",
    hasError ? "border-red-500/60" : "border-line-strong",
  );
}

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="type-eyebrow text-ink-400">
        {label}
        {required && (
          <span className="ml-1 text-gold-deep" aria-hidden>
            *
          </span>
        )}
      </span>
      <span className="mt-2.5 block">{children}</span>
      {error && (
        <span role="alert" className="mt-2 block text-[0.75rem] text-red-600">
          {error}
        </span>
      )}
    </label>
  );
}
