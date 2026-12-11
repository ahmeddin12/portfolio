// zod/mini: same rules as full zod, but tree-shakable, so the browser only
// downloads the few validators this form uses (it runs client-side too).
import * as z from "zod/mini";

/** Contact form rules, shared by the browser (instant feedback) and the server (the real check). */
export const contactSchema = z.object({
  name: z
    .string()
    .check(
      z.trim(),
      z.minLength(1, "Please enter your name."),
      z.minLength(2, "Your name needs at least 2 characters."),
      z.maxLength(100, "Please keep your name under 100 characters."),
    ),
  email: z.pipe(
    z.string().check(z.trim()),
    z.email("Please enter a valid email address."),
  ),
  message: z
    .string()
    .check(
      z.trim(),
      z.minLength(1, "Please write a message."),
      z.minLength(10, "Please write at least 10 characters."),
      z.maxLength(5000, "Please keep your message under 5,000 characters."),
    ),
});

export type ContactInput = z.output<typeof contactSchema>;
export type ContactField = keyof ContactInput;
export type ContactFieldErrors = Partial<Record<ContactField, string>>;

export const contactFields: ContactField[] = ["name", "email", "message"];

/** Validates raw form values, returning clean data or the first error per field. */
export function validateContact(values: Record<ContactField, string>) {
  const result = contactSchema.safeParse(values);
  if (result.success) return { success: true as const, data: result.data };

  const { fieldErrors } = z.flattenError(result.error);
  const errors: ContactFieldErrors = {};
  for (const field of contactFields) {
    const first = fieldErrors[field]?.[0];
    if (first) errors[field] = first;
  }
  return { success: false as const, errors };
}
