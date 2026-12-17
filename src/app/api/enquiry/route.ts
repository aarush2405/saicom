import nodemailer from "nodemailer";
import { contact } from "@/content/site";
import { clean, compose, EMPTY, LIMITS, validate, type Field, type Values } from "@/lib/enquiry-message";

/**
 * Emails an enquiry to the Saicom inbox. Nothing is stored or logged here.
 * On any failure the form offers WhatsApp and email instead, so nobody is stuck.
 * Settings are listed in .env.example.
 */
export const runtime = "nodejs";

const MAX_BYTES = 10_000;
const HOUR = 60 * 60 * 1000;
const PER_VISITOR = 5;
const IN_TOTAL = 60;

/** Counts live in memory, so each server instance keeps its own. */
let recent: { who: string; at: number }[] = [];

function allowed(who: string) {
  const now = Date.now();
  recent = recent.filter(({ at }) => now - at < HOUR);
  if (recent.length >= IN_TOTAL || recent.filter((r) => r.who === who).length >= PER_VISITOR) return false;
  recent.push({ who, at: now });
  return true;
}

const reply = (status: number) =>
  Response.json({ ok: status === 200 }, { status, headers: { "Cache-Control": "no-store" } });

function sameSite(request: Request) {
  try {
    return new URL(request.headers.get("origin") ?? "").host === request.headers.get("host");
  } catch {
    return false;
  }
}

/** The body as text, abandoned as soon as it is too long. */
async function read(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return Buffer.concat(chunks).toString("utf8");
    size += value.length;
    if (size > MAX_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
}

/** Exactly the known fields, all text and within their limits, or nothing. */
function parse(body: string): Values | null {
  let data: unknown;
  try {
    data = JSON.parse(body);
  } catch {
    return null;
  }
  if (typeof data !== "object" || data === null) return null;
  const input = data as Record<string, unknown>;
  // Hidden from people. Only a form-filling program puts anything here.
  if (input.extra) return null;
  const values = { ...EMPTY };
  for (const field of Object.keys(EMPTY) as Field[]) {
    const value = input[field];
    if (typeof value !== "string" || value.length > (field === "interest" ? 80 : LIMITS[field])) return null;
    values[field] = value;
  }
  return Object.keys(validate(values)).length ? null : values;
}

export async function POST(request: Request) {
  if (!sameSite(request)) return reply(403);
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply(415);

  const body = await read(request).catch(() => null);
  const values = body && parse(body);
  if (!values) return reply(400);

  const { SMTP_HOST = "smtp.gmail.com", SMTP_PORT = "465", SMTP_USER, SMTP_PASSWORD } = process.env;
  if (!SMTP_USER || !SMTP_PASSWORD) return reply(503);

  // The last address is the one added by the proxy nearest to us.
  const who = request.headers.get("x-forwarded-for")?.split(",").pop()?.trim() || "unknown";
  if (!allowed(who)) return reply(429);

  const port = Number(SMTP_PORT);
  try {
    await nodemailer
      .createTransport({
        host: SMTP_HOST,
        port,
        secure: port === 465,
        requireTLS: true,
        auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 8000,
      })
      .sendMail({
        from: { name: "Saicom website", address: SMTP_USER },
        to: contact.email,
        replyTo: values.email.trim() || undefined,
        subject: `Website enquiry from ${clean(values.name, LIMITS.name)}`,
        text: compose(values),
      });
    return reply(200);
  } catch (error) {
    // The code alone, such as EAUTH. The full error can repeat the visitor's details.
    console.error("Enquiry email failed:", (error as { code?: string }).code ?? "unknown");
    return reply(502);
  }
}
