/**
 * Nitro server route: POST /api/contact
 *
 * Handles the VozLook Studios contact form.
 * - Validates input
 * - Rate-limits by IP (5 req / 10 min, in-memory)
 * - Sends two branded HTML emails via Resend:
 *     1. Studio notification (with reply-to set to sender)
 *     2. Client confirmation
 */

import { defineEventHandler, readBody, getRequestHeader, setResponseStatus } from "h3";
import { Resend } from "resend";
import {
  buildStudioEmail,
  buildClientConfirmationEmail,
  type ContactFormData,
} from "../../../src/lib/email-templates";

/* ── Rate limiter (in-memory, resets on cold-start) ── */
const ipHits = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT) return true;
  entry.count++;
  return false;
}

/* ── Validation ── */
interface ValidationError { field: string; message: string }

function validate(body: Record<string, unknown>): ValidationError | null {
  if (!body.name || typeof body.name !== "string" || body.name.trim().length < 2)
    return { field: "name", message: "Name must be at least 2 characters." };
  if (!body.email || typeof body.email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email))
    return { field: "email", message: "A valid email address is required." };
  if (!body.message || typeof body.message !== "string" || body.message.trim().length < 10)
    return { field: "message", message: "Message must be at least 10 characters." };
  return null;
}

/* ── Handler ── */
export default defineEventHandler(async (event) => {
  // Only allow POST
  if (event.method !== "POST") {
    setResponseStatus(event, 405);
    return { error: "Method not allowed" };
  }

  // Rate limiting
  const forwarded = getRequestHeader(event, "x-forwarded-for") ?? "unknown";
  const ip = forwarded.split(",")[0]?.trim() ?? "unknown";

  if (isRateLimited(ip)) {
    setResponseStatus(event, 429);
    return { error: "Too many requests. Please wait a few minutes before trying again." };
  }

  // Parse & validate body
  const body = await readBody<Record<string, unknown>>(event).catch(() => null);
  if (!body || typeof body !== "object") {
    setResponseStatus(event, 400);
    return { error: "Invalid request body." };
  }

  const validationError = validate(body);
  if (validationError) {
    setResponseStatus(event, 400);
    return { error: validationError.message, field: validationError.field };
  }

  // Build data object
  const data: ContactFormData = {
    name: (body.name as string).trim(),
    email: (body.email as string).trim().toLowerCase(),
    company: typeof body.company === "string" && body.company.trim() ? body.company.trim() : undefined,
    site: typeof body.site === "string" && body.site.trim() ? body.site.trim() : undefined,
    services: Array.isArray(body.services) ? (body.services as unknown[]).filter((s): s is string => typeof s === "string") : [],
    budget: typeof body.budget === "string" && body.budget.trim() ? body.budget.trim() : undefined,
    message: (body.message as string).trim(),
  };

  // Check API key
  const apiKey = process.env["RESEND_API_KEY"] ?? "";
  const fromAddress = process.env["RESEND_FROM"] ?? "onboarding@resend.dev";
  const toAddress = process.env["RESEND_TO"] ?? "hello@vozlookstudios.com";

  if (!apiKey || apiKey.startsWith("re_xxx")) {
    console.warn("[contact] RESEND_API_KEY not configured — skipping email send (dev mode).");
    return { ok: true, dev: true };
  }

  // Send emails
  const resend = new Resend(apiKey);

  try {
    // 1. Studio notification
    await resend.emails.send({
      from: fromAddress,
      to: toAddress,
      replyTo: data.email,
      subject: `New inquiry from ${data.name}${data.company ? ` · ${data.company}` : ""}`,
      html: buildStudioEmail(data),
    });

    // 2. Client confirmation
    await resend.emails.send({
      from: fromAddress,
      to: data.email,
      subject: "We received your inquiry — VozLook Studios",
      html: buildClientConfirmationEmail(data.name),
    });
  } catch (err) {
    console.error("[contact] Resend send error:", err);
    setResponseStatus(event, 500);
    return { error: "Email delivery failed. Please try again or contact us directly." };
  }

  return { ok: true };
});
