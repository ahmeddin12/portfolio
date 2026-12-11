import { Resend } from "resend";
import type { ContactInput } from "@/lib/validation";

// Resend's shared test sender. It only delivers to the address the Resend
// account was created with; set CONTACT_FROM_EMAIL once a domain is verified.
const DEFAULT_FROM = "Portfolio contact form <onboarding@resend.dev>";

/** Sends a contact form message to CONTACT_TO_EMAIL. Returns true on success. */
export async function sendContactEmail({ name, email, message }: ContactInput) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error(
      "[contact] RESEND_API_KEY or CONTACT_TO_EMAIL is not set, so the message was not sent.",
    );
    return false;
  }

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: process.env.CONTACT_FROM_EMAIL ?? DEFAULT_FROM,
      to,
      replyTo: email,
      subject: `Portfolio message from ${name.replace(/\s+/g, " ")}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
    if (error) {
      console.error("[contact] Resend rejected the message:", error);
      return false;
    }
    return true;
  } catch (error) {
    console.error("[contact] Could not reach Resend:", error);
    return false;
  }
}
