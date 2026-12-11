"use client";

import { Send } from "lucide-react";
import {
  type FormEvent,
  type ReactNode,
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
} from "react";
import { type ContactState, sendContactMessage } from "@/app/actions/contact";
import { Cursor } from "@/components/terminal/cursor";
import { profile } from "@/content/data";
import { cn } from "@/lib/utils";
import {
  type ContactField,
  type ContactFieldErrors,
  contactFields,
  validateContact,
} from "@/lib/validation";

const initialState: ContactState = { status: "idle" };

function readValues(form: HTMLFormElement) {
  const data = new FormData(form);
  return Object.fromEntries(
    contactFields.map((field) => [field, String(data.get(field) ?? "")]),
  ) as Record<ContactField, string>;
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="font-mono text-sm text-text">
        <span aria-hidden="true" className="text-accent">
          --
        </span>
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 font-mono text-xs text-danger">
          <span aria-hidden="true">✗ </span>
          {error}
        </p>
      ) : null}
    </div>
  );
}

const inputBase =
  "mt-2 block w-full rounded-md border bg-bg px-3 py-2.5 font-mono text-sm text-text transition-colors placeholder:text-muted hover:border-muted focus:border-accent";

/**
 * Contact form. With JavaScript, fields are checked in the browser first and
 * the Server Action runs in a transition. Without it, the form posts natively.
 */
export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    sendContactMessage,
    initialState,
  );
  const [clientErrors, setClientErrors] = useState<ContactFieldErrors>({});
  const [attempted, setAttempted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  // Clear the form once a message has gone through.
  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
  }, [state]);

  const errors =
    Object.keys(clientErrors).length > 0
      ? clientErrors
      : state.status === "invalid"
        ? state.errors
        : {};
  // Re-fill fields after a no-JavaScript round trip that failed.
  const values = "values" in state ? state.values : undefined;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const result = validateContact(readValues(form));
    setAttempted(true);

    if (!result.success) {
      setClientErrors(result.errors);
      const firstInvalid = contactFields.find((field) => result.errors[field]);
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setClientErrors({});
    const data = new FormData(form);
    startTransition(() => formAction(data));
  }

  // After a failed submit, re-check as the visitor fixes fields. Not after a
  // success: the form has just been cleared and shouldn't light up red.
  function handleBlur(event: FormEvent<HTMLFormElement>) {
    if (!attempted || state.status === "success") return;
    const result = validateContact(readValues(event.currentTarget));
    setClientErrors(result.success ? {} : result.errors);
  }

  const fieldProps = (field: ContactField) => ({
    id: `contact-${field}`,
    name: field,
    required: true,
    defaultValue: values?.[field],
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
    className: cn(inputBase, errors[field] ? "border-danger" : "border-border"),
  });

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={handleSubmit}
      onBlur={handleBlur}
      noValidate
      className="space-y-5"
    >
      <Field id="contact-name" label="name" error={errors.name}>
        <input
          {...fieldProps("name")}
          type="text"
          autoComplete="name"
          maxLength={100}
          placeholder="Your name"
        />
      </Field>

      <Field id="contact-email" label="email" error={errors.email}>
        <input
          {...fieldProps("email")}
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@company.com"
        />
      </Field>

      <Field id="contact-message" label="message" error={errors.message}>
        <textarea
          {...fieldProps("message")}
          rows={6}
          maxLength={5000}
          placeholder="Tell me about the project or role"
          className={cn(fieldProps("message").className, "resize-y")}
        />
      </Field>

      {/* Honeypot: hidden from people and screen readers, tempting to bots. */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-md bg-accent px-5 font-mono text-sm font-medium whitespace-nowrap text-bg transition-colors hover:bg-accent-hover disabled:cursor-wait disabled:opacity-70"
        >
          <Send size={16} aria-hidden="true" />
          {pending ? "Sending…" : "Send message"}
        </button>

        <div role="status" aria-live="polite" className="font-mono text-sm">
          <ContactStatus state={state} pending={pending} />
        </div>
      </div>
    </form>
  );
}

function EmailMe() {
  return (
    <a
      href={`mailto:${profile.email}`}
      className="underline decoration-current/40 underline-offset-4 hover:text-accent-hover"
    >
      email me directly
    </a>
  );
}

/** Terminal-style output line under the form. */
function ContactStatus({
  state,
  pending,
}: {
  state: ContactState;
  pending: boolean;
}) {
  if (pending) {
    return (
      <p className="text-muted">
        sending
        <Cursor />
      </p>
    );
  }
  switch (state.status) {
    case "success":
      return (
        <p className="text-accent">
          <span aria-hidden="true">✓ </span>message sent
          <span className="text-muted"> · thanks for reaching out</span>
        </p>
      );
    case "rate-limited":
      return (
        <p className="text-danger">
          <span aria-hidden="true">✗ </span>too many messages, please try again
          later or <EmailMe />
        </p>
      );
    case "error":
      return (
        <p className="text-danger">
          <span aria-hidden="true">✗ </span>something went wrong, please{" "}
          <EmailMe />
        </p>
      );
    default:
      return null;
  }
}
