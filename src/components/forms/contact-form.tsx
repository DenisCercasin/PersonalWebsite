"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { Check, Send } from "lucide-react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const t = useTranslations("contactForm");
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = t("errorName");
    if (!email) next.email = t("errorEmail");
    else if (!EMAIL_RE.test(email)) next.email = t("errorEmailInvalid");
    if (!message) next.message = t("errorMessage");

    setErrors(next);
    if (Object.keys(next).length > 0) {
      const firstInvalid = form.querySelector<HTMLElement>("[aria-invalid='true']");
      firstInvalid?.focus();
      return;
    }

    // No backend is wired up in this template: compose an email the visitor's
    // client can send. Swap for a POST to a route handler when a provider exists.
    const body = `${message}\n\n— ${name} (${email})`;
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
      subject || t("subjectFallback", { name }),
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-4 rounded-[var(--radius-lg)] border border-hairline bg-paper-raised p-8"
      >
        <span className="flex size-11 items-center justify-center rounded-full bg-accent text-paper">
          <Check className="size-5" aria-hidden="true" />
        </span>
        <h3 className="text-title text-ink">{t("successTitle")}</h3>
        <p className="max-w-md text-body text-ink-soft">
          {t("successBody")}{" "}
          <a
            href={`mailto:${site.email}`}
            className="link-underline font-medium text-ink"
          >
            {site.email}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <Field
        label={t("name")}
        name="name"
        autoComplete="name"
        error={errors.name}
        required
      />
      <Field
        label={t("email")}
        name="email"
        type="email"
        autoComplete="email"
        error={errors.email}
        required
      />
      <Field
        label={t("subject")}
        name="subject"
        autoComplete="off"
        optionalLabel={t("optional")}
      />
      <Field
        label={t("message")}
        name="message"
        error={errors.message}
        required
        multiline
      />
      <div className="flex items-center gap-4 pt-2">
        <button
          type="submit"
          className="group inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-full)] bg-ink px-6 font-medium text-paper transition-colors duration-[var(--animate-duration-base)] hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {t("send")}
          <Send className="size-4 transition-transform duration-[var(--animate-duration-base)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </form>
  );
}

interface FieldProps {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  error?: string;
  required?: boolean;
  /** When set, marks the field optional and shows this label (localized). */
  optionalLabel?: string;
  multiline?: boolean;
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  error,
  required,
  optionalLabel,
  multiline,
}: FieldProps) {
  const id = `field-${name}`;
  const errorId = `${id}-error`;
  const invalid = Boolean(error);

  const control =
    "w-full rounded-[var(--radius-sm)] border bg-paper-raised px-4 py-3 text-body text-ink placeholder:text-ink-muted transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="flex items-baseline justify-between font-mono text-[0.72rem] uppercase tracking-[0.08em] text-ink-soft"
      >
        {label}
        {optionalLabel && <span className="text-ink-muted">{optionalLabel}</span>}
      </label>
      {multiline ? (
        <textarea
          id={id}
          name={name}
          rows={5}
          required={required}
          aria-required={required}
          aria-invalid={invalid}
          aria-describedby={invalid ? errorId : undefined}
          className={cn(control, "resize-y", invalid ? "border-accent" : "border-hairline-strong")}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          autoComplete={autoComplete}
          required={required}
          aria-required={required}
          aria-invalid={invalid}
          aria-describedby={invalid ? errorId : undefined}
          className={cn(control, invalid ? "border-accent" : "border-hairline-strong")}
        />
      )}
      {invalid && (
        <p id={errorId} className="text-small text-accent">
          {error}
        </p>
      )}
    </div>
  );
}
