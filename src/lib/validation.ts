import { z } from "zod";

/** Contact form rules, shared by the browser (instant feedback) and the server (the real check). */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your name.")
    .min(2, "Your name needs at least 2 characters.")
    .max(100, "Please keep your name under 100 characters."),
  email: z.string().trim().pipe(z.email("Please enter a valid email address.")),
  message: z
    .string()
    .trim()
    .min(1, "Please write a message.")
    .min(10, "Please write at least 10 characters.")
    .max(5000, "Please keep your message under 5,000 characters."),
});

export type ContactInput = z.infer<typeof contactSchema>;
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
