import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  IMPACT_METRICS,
  JOIN_MOVEMENT,
  OFFICE_CONTACT,
  SUPPORT_TYPES,
  WHERE_WE_OPERATE,
} from "../data/impactAndContact";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^\+?[\d\s()-]{9,18}$/;

const inquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters)."),
  contact: z
    .string()
    .trim()
    .min(1, "Please enter an email address or phone number so we can reply.")
    .refine(
      (val) => emailRegex.test(val) || phoneRegex.test(val),
      "Enter a valid email address or phone number (for example, +256 776032924)."
    ),
  supportType: z.enum(SUPPORT_TYPES),
  message: z
    .string()
    .trim()
    .min(10, "Please share a brief note (at least 10 characters) about how you would like to connect."),
});

/**
 * ImpactAndContactSection combines:
 * - Band 1 (#where-we-operate): Iganga District context + 4-card Impact So Far metrics
 * - Band 2 (#get-involved): Join the Movement editorial invitation
 * - Band 3 (#donate & #contact): Office & Direct Contact card + React Hook Form/Zod Pledge & Inquiry Form
 */
export function ImpactAndContactSection({
  selectedDonation = null,
  onClearDonation,
  onSelectSection,
}) {
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(inquirySchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {
      fullName: "",
      contact: "",
      supportType: selectedDonation
        ? "Financial Contribution / Donation"
        : "General Inquiry",
      message: "",
    },
  });

  // When a visitor picks a program donation tier in ProgramsSection, switch the form cleanly
  useEffect(() => {
    if (selectedDonation) {
      setSubmittedRecord(null);
      setValue("supportType", "Financial Contribution / Donation", {
        shouldValidate: false,
      });
    }
  }, [selectedDonation, setValue]);

  const handleChoosePathway = (supportType) => {
    setSubmittedRecord(null);
    setValue("supportType", supportType, { shouldValidate: false });
    onSelectSection?.("donate");
  };

  const onSubmit = async (values) => {
    setIsProcessing(true);
    // Calm 250ms transition so submitting feedback is perceptible and clear
    await new Promise((resolve) => setTimeout(resolve, 250));

    setSubmittedRecord({
      ...values,
      selectedDonation,
    });
    setIsProcessing(false);
    reset({
      fullName: "",
      contact: "",
      supportType: "General Inquiry",
      message: "",
    });
  };

  const buildMailtoHref = (record) => {
    const subjectParts = [record.supportType];
    if (record.selectedDonation) {
      subjectParts.push(
        `$${record.selectedDonation.option.amount} — ${record.selectedDonation.programTitle}`
      );
    }
    const subject = encodeURIComponent(
      `BCF Inquiry: ${subjectParts.join(" | ")}`
    );
    const bodyLines = [
      `Name: ${record.fullName}`,
      `Contact: ${record.contact}`,
      `Interest / Support Type: ${record.supportType}`,
      record.selectedDonation
        ? `Selected Program Gift: ${record.selectedDonation.programTitle} — $${record.selectedDonation.option.amount} (${record.selectedDonation.option.label})`
        : "Selected Program Gift: General Support or Inquiry",
      "",
      "Message:",
      record.message,
    ];
    return `mailto:${OFFICE_CONTACT.email}?subject=${subject}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
  };

  return (
    <div className="bg-bg-canvas">
      {/* ====================================================================
          BAND 1 — WHERE WE OPERATE & OUR IMPACT SO FAR (#where-we-operate)
          ==================================================================== */}
      <section
        id="where-we-operate"
        aria-labelledby="where-we-operate-heading"
        className="scroll-mt-20 border-b border-border-subtle"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          {/* Where We Operate Header & Context */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.09em] text-brand-forest">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-brand-harvest"
                />
                <span>{WHERE_WE_OPERATE.kicker}</span>
              </p>

              <h2
                id="where-we-operate-heading"
                className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary leading-[1.18] sm:text-4xl"
              >
                {WHERE_WE_OPERATE.heading}
              </h2>

              <p className="mt-4 max-w-prose text-base leading-[1.65] text-ink-secondary">
                {WHERE_WE_OPERATE.lead}
              </p>

              {/* Grounded regional badge */}
              <div className="mt-6 rounded-2xl border border-border-subtle bg-bg-tint-earth p-5">
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand-harvest-ink">
                  Operational Home
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-ink-primary">
                  Iganga District · Eastern Uganda
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  Coordinated locally from Nambale Sub-county along the
                  Iganga–Kaliro road, ensuring every program stays directly
                  accountable to the families it serves.
                </p>
              </div>
            </div>

            {/* Local Realities Cards (3 focused pillars) */}
            <div className="lg:col-span-7 grid grid-cols-1 gap-4">
              {WHERE_WE_OPERATE.contextCards.map((item, idx) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-border-subtle bg-bg-surface p-6 transition-colors duration-200 hover:border-brand-forest/35"
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      aria-hidden="true"
                      className={[
                        "bcf-tabular mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold",
                        idx === 0
                          ? "bg-bg-tint-earth text-brand-forest"
                          : idx === 1
                            ? "bg-[#FDF6EC] text-brand-harvest-ink"
                            : "bg-bg-tint-earth text-brand-leaf",
                      ].join(" ")}
                    >
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-sans text-base font-semibold tracking-[-0.015em] text-ink-primary leading-[1.25]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-[1.65] text-ink-secondary">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Our Impact So Far — 4-Card Metric Grid */}
          <div className="mt-14 lg:mt-20 pt-12 border-t border-border-subtle">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.09em] text-brand-harvest-ink">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 rounded-full bg-brand-harvest"
                  />
                  <span>Measured Ground Transformation</span>
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-ink-primary leading-[1.2] sm:text-3xl">
                  Our Impact So Far
                </h3>
              </div>
              <p className="text-sm text-ink-secondary max-w-md">
                Honest, verifiable community milestones achieved alongside
                families, schools, and local partners in Iganga District.
              </p>
            </div>

            <dl className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {IMPACT_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-bg-surface p-6 transition-colors duration-200 hover:border-brand-forest/40"
                >
                  <dt className="sr-only">{metric.label}</dt>
                  <dd className="m-0">
                    <span
                      className={[
                        "bcf-tabular block font-display text-4xl font-bold tracking-[-0.025em] leading-none sm:text-[2.75rem]",
                        metric.accent === "harvest"
                          ? "text-brand-harvest-ink"
                          : metric.accent === "leaf"
                            ? "text-brand-leaf"
                            : "text-brand-forest",
                      ].join(" ")}
                    >
                      {metric.value}
                    </span>
                    <p className="mt-3 text-sm font-medium leading-[1.55] text-ink-primary">
                      {metric.label}
                    </p>
                  </dd>
                  <span
                    aria-hidden="true"
                    className={[
                      "mt-5 block h-1 w-10 rounded-full",
                      metric.accent === "harvest"
                        ? "bg-brand-harvest"
                        : metric.accent === "leaf"
                          ? "bg-brand-leaf"
                          : "bg-brand-forest",
                    ].join(" ")}
                  />
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ====================================================================
          BAND 2 — JOIN THE MOVEMENT (#get-involved)
          ==================================================================== */}
      <section
        id="get-involved"
        aria-labelledby="join-movement-heading"
        className="scroll-mt-20 border-b border-border-subtle bg-bg-tint-earth/70"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="rounded-2xl border border-border-subtle bg-bg-surface p-7 sm:p-10 lg:p-12 shadow-[0_2px_14px_rgba(22,36,27,0.03)]">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.09em] text-brand-harvest-ink">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 rounded-full bg-brand-harvest"
                  />
                  <span>{JOIN_MOVEMENT.kicker}</span>
                </p>

                <h2
                  id="join-movement-heading"
                  className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary leading-[1.18] sm:text-4xl"
                >
                  {JOIN_MOVEMENT.heading}
                </h2>

                <p className="mt-4 max-w-2xl text-base leading-[1.65] text-ink-secondary">
                  {JOIN_MOVEMENT.description}
                </p>
              </div>

              <div className="lg:col-span-5">
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-ink-primary">
                  Choose how you&apos;d like to take part
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {JOIN_MOVEMENT.pathways.map((pathway) => (
                    <a
                      key={pathway.label}
                      href="#donate"
                      onClick={() => handleChoosePathway(pathway.supportType)}
                      className="group flex min-h-[48px] items-center justify-between gap-2 rounded-xl border border-border-subtle bg-bg-canvas px-4 py-2.5 text-sm font-semibold text-ink-primary no-underline transition-colors duration-150 hover:border-brand-forest hover:bg-bg-tint-earth hover:text-brand-forest"
                    >
                      <span>{pathway.label}</span>
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                        className="shrink-0 text-brand-forest transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                      >
                        <path
                          d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          BAND 3 — SUPPORT / PLEDGE & GET IN TOUCH (#donate & #contact)
          ==================================================================== */}
      <section
        id="donate"
        aria-labelledby="contact-support-heading"
        className="scroll-mt-20 border-b border-border-subtle bg-bg-canvas"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.09em] text-brand-forest">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-brand-harvest"
              />
              <span>Get in Touch • Support Our Mission</span>
            </p>
            <h2
              id="contact-support-heading"
              className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary leading-[1.18] sm:text-4xl"
            >
              Connect Directly With Our Team in Iganga
            </h2>
            <p className="mt-3 text-base leading-[1.6] text-ink-secondary">
              {OFFICE_CONTACT.getInTouchLead}.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column (5 cols) — Office & Direct Contact Card (#contact) */}
            <aside
              id="contact"
              aria-label="Budiba Charity Foundation office and direct contact details"
              className="scroll-mt-24 lg:col-span-5 space-y-5"
            >
              <div className="rounded-2xl border border-border-subtle bg-bg-surface p-6 sm:p-7">
                <h3 className="font-display text-xl font-bold text-ink-primary">
                  Foundation Office &amp; Direct Lines
                </h3>
                <p className="mt-2 text-sm leading-[1.6] text-ink-secondary">
                  {OFFICE_CONTACT.getInTouchLead}.
                </p>

                <dl className="mt-6 space-y-5 text-sm">
                  {/* Office Address */}
                  <div className="flex items-start gap-3.5">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-bg-tint-earth text-brand-forest"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M12 20.5C12 20.5 18.5 14.9 18.5 9.8C18.5 6.2 15.6 3.5 12 3.5C8.4 3.5 5.5 6.2 5.5 9.8C5.5 14.9 12 20.5 12 20.5Z"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinejoin="round"
                        />
                        <circle
                          cx="12"
                          cy="9.8"
                          r="2.4"
                          stroke="currentColor"
                          strokeWidth="1.75"
                        />
                      </svg>
                    </span>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-[0.07em] text-ink-secondary">
                        {OFFICE_CONTACT.visitLabel}
                      </dt>
                      <dd className="mt-1 font-medium leading-relaxed text-ink-primary">
                        {OFFICE_CONTACT.address}
                      </dd>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3.5">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-bg-tint-earth text-brand-forest"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <rect
                          x="3.5"
                          y="5.5"
                          width="17"
                          height="13"
                          rx="2"
                          stroke="currentColor"
                          strokeWidth="1.75"
                        />
                        <path
                          d="M4.5 7L12 12.7L19.5 7"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs font-bold uppercase tracking-[0.07em] text-ink-secondary">
                        Email
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={`mailto:${OFFICE_CONTACT.email}`}
                          className="inline-flex min-h-[44px] items-center break-all font-semibold text-brand-forest underline decoration-border-subtle underline-offset-4 transition-colors duration-150 hover:text-brand-forest-dark hover:decoration-brand-forest"
                        >
                          {OFFICE_CONTACT.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  {/* Phone Numbers */}
                  <div className="flex items-start gap-3.5">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-bg-tint-earth text-brand-forest"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M6.8 4.5H9.6L11 8.4L9.2 9.8C10.2 11.9 12.1 13.8 14.2 14.8L15.6 13L19.5 14.4V17.2C19.5 18.4 18.5 19.4 17.3 19.3C10.5 18.7 5.3 13.5 4.7 6.7C4.6 5.5 5.6 4.5 6.8 4.5Z"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-[0.07em] text-ink-secondary">
                        Phone
                      </dt>
                      <dd className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                        {OFFICE_CONTACT.phones.map((phone, index) => (
                          <span
                            key={phone.href}
                            className="inline-flex items-center gap-2"
                          >
                            {index > 0 && (
                              <span
                                aria-hidden="true"
                                className="text-ink-secondary"
                              >
                                /
                              </span>
                            )}
                            <a
                              href={phone.href}
                              className="bcf-tabular inline-flex min-h-[44px] items-center font-semibold text-ink-primary underline decoration-border-subtle underline-offset-4 transition-colors duration-150 hover:text-brand-forest hover:decoration-brand-forest"
                            >
                              {phone.display}
                            </a>
                          </span>
                        ))}
                      </dd>
                    </div>
                  </div>
                </dl>

                {/* Legal Status Footer Strip */}
                <div className="mt-6 rounded-xl border border-border-subtle bg-bg-tint-earth/85 px-4 py-3.5 text-xs">
                  <p className="font-semibold text-ink-primary">
                    {OFFICE_CONTACT.legalStatus}
                  </p>
                  <p className="mt-0.5 text-ink-secondary bcf-tabular">
                    Reg. No:{" "}
                    <strong className="font-semibold text-ink-primary">
                      {OFFICE_CONTACT.registrationNumber}
                    </strong>
                  </p>
                </div>
              </div>
            </aside>

            {/* Right Column (7 cols) — Support Inquiry / Pledge Form */}
            <div className="lg:col-span-7 rounded-2xl border border-border-subtle bg-bg-surface p-6 sm:p-8 shadow-[0_2px_14px_rgba(22,36,27,0.03)]">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border-subtle pb-5">
                <div>
                  <h3 className="font-display text-xl font-bold text-ink-primary sm:text-2xl">
                    Support Pledge &amp; Inquiry Form
                  </h3>
                  <p className="mt-1 text-sm text-ink-secondary">
                    Tell us how you would like to support or partner with BCF.
                    Our Iganga coordinators respond directly with verified
                    transfer details or next steps.
                  </p>
                </div>
              </div>

              {/* Preselected Program Donation Summary OR Calm Default State */}
              <div className="mt-5">
                {selectedDonation ? (
                  <div
                    aria-live="polite"
                    className="rounded-xl border border-brand-harvest/55 bg-[#FDF6EC] p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-[0.72rem] font-bold uppercase tracking-[0.08em] text-brand-harvest-ink">
                          Selected Program Contribution
                        </p>
                        <p className="mt-1 font-display text-base font-bold text-ink-primary">
                          {selectedDonation.programTitle}
                        </p>
                        <p className="mt-0.5 text-sm text-ink-primary">
                          <span className="bcf-tabular font-bold text-brand-forest">
                            ${selectedDonation.option.amount}
                          </span>{" "}
                          — {selectedDonation.option.label}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <a
                          href="#what-we-do"
                          onClick={() => onSelectSection?.("what-we-do")}
                          className="inline-flex min-h-[44px] items-center rounded-lg border border-border-subtle bg-bg-surface px-3 text-xs font-semibold text-ink-primary no-underline transition-colors duration-150 hover:border-brand-forest/45"
                        >
                          Change
                        </a>
                        <button
                          type="button"
                          onClick={() => onClearDonation?.()}
                          className="inline-flex min-h-[44px] items-center rounded-lg border border-border-subtle bg-bg-surface px-3 text-xs font-semibold text-ink-secondary transition-colors duration-150 hover:border-status-error/50 hover:text-status-error cursor-pointer"
                        >
                          Clear
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-bg-tint-earth/70 px-4 py-3 text-xs text-ink-secondary">
                    <div>
                      <span className="font-semibold text-ink-primary">
                        Current focus:{" "}
                      </span>
                      <span>General Support or Inquiry</span>
                    </div>
                    <a
                      href="#what-we-do"
                      onClick={() => onSelectSection?.("what-we-do")}
                      className="inline-flex min-h-[36px] items-center font-semibold text-brand-forest underline decoration-border-subtle underline-offset-4 hover:decoration-brand-forest"
                    >
                      Or select a specific program gift ($10–$500)
                    </a>
                  </div>
                )}
              </div>

              {/* Confirmation State OR Interactive Form */}
              <div aria-live="polite" className="mt-6">
                {submittedRecord ? (
                  <div
                    role="status"
                    className="rounded-xl border border-brand-forest/30 bg-bg-canvas p-6 space-y-4"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-forest text-ink-inverse"
                      >
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                          <path
                            d="M4.5 10.5L8.2 14.2L15.5 6.5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <div>
                        <h4 className="font-display text-lg font-bold text-ink-primary">
                          Thank you, {submittedRecord.fullName} — your request is
                          ready
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                          We have prepared your{" "}
                          <strong className="font-semibold text-ink-primary">
                            {submittedRecord.supportType}
                          </strong>{" "}
                          summary. Because we coordinate contributions and
                          partnerships personally from Iganga (with no automatic
                          card charge here), you can send this summary straight
                          to our desk or call us anytime.
                        </p>
                      </div>
                    </div>

                    <dl className="rounded-lg border border-border-subtle bg-bg-surface p-4 text-xs space-y-2">
                      <div className="flex flex-wrap justify-between gap-2">
                        <dt className="text-ink-secondary">Contact</dt>
                        <dd className="font-semibold text-ink-primary">
                          {submittedRecord.contact}
                        </dd>
                      </div>
                      <div className="flex flex-wrap justify-between gap-2">
                        <dt className="text-ink-secondary">Support Focus</dt>
                        <dd className="font-semibold text-ink-primary bcf-tabular">
                          {submittedRecord.selectedDonation
                            ? `${submittedRecord.selectedDonation.programTitle} ($${submittedRecord.selectedDonation.option.amount})`
                            : submittedRecord.supportType}
                        </dd>
                      </div>
                      <div className="pt-2 border-t border-border-subtle">
                        <dt className="text-ink-secondary">Your Note</dt>
                        <dd className="mt-1 text-ink-primary leading-relaxed">
                          {submittedRecord.message}
                        </dd>
                      </div>
                    </dl>

                    <div className="rounded-lg border border-border-subtle bg-bg-tint-earth/80 p-3.5 text-xs text-ink-secondary">
                      Direct BCF Coordination Desk:{" "}
                      <a
                        href={`mailto:${OFFICE_CONTACT.email}`}
                        className="font-semibold text-brand-forest underline underline-offset-2"
                      >
                        {OFFICE_CONTACT.email}
                      </a>{" "}
                      •{" "}
                      <a
                        href={OFFICE_CONTACT.phones[0].href}
                        className="bcf-tabular font-semibold text-ink-primary underline underline-offset-2"
                      >
                        {OFFICE_CONTACT.phones[0].display}
                      </a>{" "}
                      /{" "}
                      <a
                        href={OFFICE_CONTACT.phones[1].href}
                        className="bcf-tabular font-semibold text-ink-primary underline underline-offset-2"
                      >
                        {OFFICE_CONTACT.phones[1].display}
                      </a>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href={buildMailtoHref(submittedRecord)}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-brand-forest px-5 py-2.5 text-sm font-semibold text-ink-inverse no-underline transition-colors duration-150 hover:bg-brand-forest-dark"
                      >
                        Open Pre-filled Email to BCF
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedRecord(null)}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border-subtle bg-bg-surface px-4 py-2.5 text-sm font-semibold text-ink-primary transition-colors duration-150 hover:bg-bg-tint-earth cursor-pointer"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Full Name */}
                      <div>
                        <label
                          htmlFor="bcf-full-name"
                          className="block text-sm font-semibold text-ink-primary"
                        >
                          Full Name{" "}
                          <span
                            aria-hidden="true"
                            className="text-brand-harvest-ink"
                          >
                            *
                          </span>
                        </label>
                        <input
                          id="bcf-full-name"
                          type="text"
                          autoComplete="name"
                          placeholder="e.g. Sarah Namono"
                          aria-invalid={errors.fullName ? "true" : "false"}
                          aria-describedby={
                            errors.fullName ? "bcf-full-name-error" : undefined
                          }
                          {...register("fullName")}
                          className={[
                            "mt-1.5 w-full min-h-[46px] rounded-lg border bg-bg-canvas px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-secondary/65 transition-colors duration-150",
                            errors.fullName
                              ? "border-status-error"
                              : "border-border-subtle hover:border-brand-forest/50",
                          ].join(" ")}
                        />
                        {errors.fullName && (
                          <p
                            id="bcf-full-name-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-status-error"
                          >
                            {errors.fullName.message}
                          </p>
                        )}
                      </div>

                      {/* Email or Phone */}
                      <div>
                        <label
                          htmlFor="bcf-contact"
                          className="block text-sm font-semibold text-ink-primary"
                        >
                          Email or Phone (+256...){" "}
                          <span
                            aria-hidden="true"
                            className="text-brand-harvest-ink"
                          >
                            *
                          </span>
                        </label>
                        <input
                          id="bcf-contact"
                          type="text"
                          autoComplete="email"
                          placeholder="you@example.org or +256 776..."
                          aria-invalid={errors.contact ? "true" : "false"}
                          aria-describedby={
                            errors.contact ? "bcf-contact-error" : undefined
                          }
                          {...register("contact")}
                          className={[
                            "mt-1.5 w-full min-h-[46px] rounded-lg border bg-bg-canvas px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-secondary/65 transition-colors duration-150",
                            errors.contact
                              ? "border-status-error"
                              : "border-border-subtle hover:border-brand-forest/50",
                          ].join(" ")}
                        />
                        {errors.contact && (
                          <p
                            id="bcf-contact-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-status-error"
                          >
                            {errors.contact.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Interest / Support Type */}
                    <div>
                      <label
                        htmlFor="bcf-support-type"
                        className="block text-sm font-semibold text-ink-primary"
                      >
                        Interest / Support Type
                      </label>
                      <select
                        id="bcf-support-type"
                        {...register("supportType")}
                        className="mt-1.5 w-full min-h-[46px] rounded-lg border border-border-subtle bg-bg-canvas px-3.5 py-2.5 text-sm text-ink-primary transition-colors duration-150 hover:border-brand-forest/50"
                      >
                        {SUPPORT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Message / Notes */}
                    <div>
                      <label
                        htmlFor="bcf-message"
                        className="block text-sm font-semibold text-ink-primary"
                      >
                        Message / Notes{" "}
                        <span
                          aria-hidden="true"
                          className="text-brand-harvest-ink"
                        >
                          *
                        </span>
                      </label>
                      <textarea
                        id="bcf-message"
                        rows={4}
                        placeholder={
                          selectedDonation
                            ? `I would like to support ${selectedDonation.programTitle} ($${selectedDonation.option.amount} — ${selectedDonation.option.label}). Please share how to proceed...`
                            : "Share your questions, partnership idea, volunteering skills, or how you would like to support families in Iganga..."
                        }
                        aria-invalid={errors.message ? "true" : "false"}
                        aria-describedby={
                          errors.message ? "bcf-message-error" : undefined
                        }
                        {...register("message")}
                        className={[
                          "mt-1.5 w-full rounded-lg border bg-bg-canvas px-3.5 py-2.5 text-sm leading-relaxed text-ink-primary placeholder:text-ink-secondary/65 transition-colors duration-150",
                          errors.message
                            ? "border-status-error"
                            : "border-border-subtle hover:border-brand-forest/50",
                        ].join(" ")}
                      />
                      {errors.message && (
                        <p
                          id="bcf-message-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-status-error"
                        >
                          {errors.message.message}
                        </p>
                      )}
                    </div>

                    {/* Submit Row & Honest Expectation Note */}
                    <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="submit"
                        disabled={isProcessing}
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-brand-forest px-6 py-3 text-[0.9375rem] font-semibold text-ink-inverse shadow-[0_2px_10px_rgba(27,94,58,0.16)] transition-colors duration-150 hover:bg-brand-forest-dark disabled:opacity-65 cursor-pointer"
                      >
                        <span
                          aria-hidden="true"
                          className="inline-block h-2 w-2 rounded-full bg-brand-harvest"
                        />
                        <span>
                          {isProcessing
                            ? "Preparing Request..."
                            : selectedDonation
                              ? `Send Support Pledge ($${selectedDonation.option.amount})`
                              : "Send Inquiry or Support Pledge"}
                        </span>
                      </button>

                      <p className="text-xs text-ink-secondary max-w-xs">
                        Direct inquiry to our Iganga team—no card details or
                        automatic charges on this form.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
