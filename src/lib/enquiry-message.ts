import { services } from "@/content/services";
import { solutions } from "@/content/solutions";

/** The enquiry itself: limits, checks and wording. Used by the form and by the server. */

export const LIMITS = { name: 80, phone: 20, email: 120, location: 120, message: 1000 } as const;
export type Field = keyof typeof LIMITS | "interest";
export type Values = Record<Field, string>;
export type Errors = Partial<Record<Field, string>>;

export const EMPTY: Values = { name: "", phone: "", email: "", interest: "", location: "", message: "" };

/** Links may only choose from these. Any other value in the address is ignored. */
export const INTERESTS = new Map<string, string>(
  [...solutions, ...services].map((item) => [item.slug, item.title]),
);

/** Single line, no control or direction-changing characters, within the limit. */
export const clean = (value: string, limit: number) =>
  value.replace(/[\p{Cc}\p{Cf}\s]+/gu, " ").trim().slice(0, limit);

export function validate(values: Values) {
  const errors: Errors = {};
  if (clean(values.name, LIMITS.name).length < 2) errors.name = "Enter your name";
  const digits = values.phone.replace(/\D/g, "");
  if (!/^[0-9+\-\s()]+$/.test(values.phone.trim()) || digits.length < 8 || digits.length > 15 || /^(\d)\1+$/.test(digits))
    errors.phone = "Enter a phone number, like 98765 43210";
  if (values.email.trim() && !/^[^\s@,;:<>()"\\]+@[^\s@,;:<>()"\\]+\.[^\s@,;:<>()"\\]+$/.test(values.email.trim()))
    errors.email = "Check the email address, or leave it empty";
  if (clean(values.message, LIMITS.message).length < 10)
    errors.message = "Write a sentence about what you need";
  return errors;
}

export function compose(values: Values) {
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
