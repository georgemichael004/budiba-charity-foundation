import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address (for example, name@example.org)."),
});

/**
 * Calm, accessible field-updates signup form using React Hook Form + Zod.
 * Validates on blur and submit, renders inline error copy in --status-error,
 * and announces status messages politely via aria-live="polite".
 */
export function NewsletterForm() {
  const [submittedEmail, setSubmittedEmail] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(newsletterSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: { email: "" },
  });

  const onSubmit = (data) => {
    setSubmittedEmail(data.email);
    reset();
  };

  return (
    <div className="w-full max-w-md">
      <p className="font-display text-base font-semibold text-ink-primary">
        Quarterly Field Notes
      </p>
      <p className="mt-1 text-sm text-ink-secondary">
        Occasional seasonal updates from households and partner schools in Iganga
        District—never noisy, never shared.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-3.5"
        aria-label="Subscribe to quarterly field notes"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
          <div className="flex-1">
            <label htmlFor="bcf-newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="bcf-newsletter-email"
              type="email"
              autoComplete="email"
              placeholder="you@organization.org"
              aria-invalid={errors.email ? "true" : "false"}
              aria-describedby={
                errors.email ? "bcf-newsletter-error" : "bcf-newsletter-status"
              }
              {...register("email")}
              className={[
                "w-full min-h-[44px] rounded-lg border bg-bg-surface px-3.5 py-2 text-sm text-ink-primary placeholder:text-ink-secondary/65 transition-colors duration-150",
                errors.email
                  ? "border-status-error focus-visible:outline-status-error"
                  : "border-border-subtle hover:border-brand-forest/50",
              ].join(" ")}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg bg-brand-forest px-4.5 py-2 text-sm font-semibold text-ink-inverse transition-colors duration-150 hover:bg-brand-forest-dark disabled:opacity-60 cursor-pointer"
          >
            Subscribe
          </button>
        </div>

        {/* Accessible inline validation & confirmation announcements */}
        <div aria-live="polite" className="mt-2 min-h-[1.25rem]">
          {errors.email ? (
            <p
              id="bcf-newsletter-error"
              role="alert"
              className="text-xs font-medium text-status-error"
            >
              {errors.email.message}
            </p>
          ) : submittedEmail ? (
            <p
              id="bcf-newsletter-status"
              className="text-xs font-medium text-brand-leaf"
            >
              Thank you—we recorded {submittedEmail} for our next quarterly
              update from Iganga.
            </p>
          ) : (
            <span id="bcf-newsletter-status" className="sr-only">
              Enter an email address to receive quarterly field notes.
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
