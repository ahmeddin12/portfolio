"use server";

import { headers } from "next/headers";
import { sendContactEmail } from "@/lib/email";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  type ContactField,
  type ContactFieldErrors,
  contactFields,
  validateContact,
} from "@/lib/validation";

type ContactValues = Record<ContactField, string>;

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "invalid"; errors: ContactFieldErrors; values: ContactValues }
  | { status: "rate-limited"; values: ContactValues }
  | { status: "error"; values: ContactValues };

async function clientIp() {
  const requestHeaders = await headers();
  return (
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    requestHeaders.get("x-real-ip") ||
    "unknown"
  );
}

/** Contact form Server Action: honeypot → validation → rate limit → Resend. */
export async function sendContactMessage(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Bots fill the hidden "website" field. Pretend it worked and send nothing.
  if (String(formData.get("website") ?? "").length > 0) {
    return { status: "success" };
  }

  const values = Object.fromEntries(
    contactFields.map((field) => [field, String(formData.get(field) ?? "")]),
  ) as ContactValues;

  const result = validateContact(values);
  if (!result.success) {
    return { status: "invalid", errors: result.errors, values };
  }

  if (!checkRateLimit(await clientIp())) {
    return { status: "rate-limited", values };
  }

  const sent = await sendContactEmail(result.data);
  return sent ? { status: "success" } : { status: "error", values };
}
