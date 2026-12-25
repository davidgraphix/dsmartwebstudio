"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Button, ButtonLink } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Icon } from "@/components/ui/Icon";
import { OptionCard, SelectField, TextAreaField, TextField } from "./Field";
import { QUOTE_SERVICE_OPTIONS } from "@/data/services";
import { BUDGET_BANDS, TIMELINE_OPTIONS } from "@/data/pricing";
import { COUNTRIES, currencyForCountry, type CurrencyCode } from "@/lib/currency/config";
import { formatBudget } from "@/lib/currency/format";
import { CurrencySelector } from "@/components/pricing/CurrencySelector";
import { SITE } from "@/data/site";
import {
  DETAILS_MAX,
  DETAILS_MIN,
  EMAIL_PATTERN,
  FIELD_MESSAGES,
  HONEYPOT_FIELD,
  PHONE_PATTERN,
  WEBSITE_PATTERN,
} from "@/lib/enquiry-fields";
import { useCurrency } from "@/providers/CurrencyProvider";
import { track } from "@/lib/analytics";
import { quoteWhatsAppMessage, whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type FormState = {
  service: string;
  name: string;
  business: string;
  email: string;
  phone: string;
  website: string;
  country: string;
  details: string;
  /** Budget band id. The label depends on the currency, so it is derived. */
  budget: string;
  timeline: string;
};

const EMPTY: FormState = {
  service: "",
  name: "",
  business: "",
  email: "",
  phone: "",
  website: "",
  country: "",
  details: "",
  budget: "",
  timeline: "",
};

const STEPS = [
  { id: "service", title: "What do you need?", caption: "Pick the closest match." },
  { id: "about", title: "About you", caption: "So we know who we are talking to." },
  { id: "details", title: "About the project", caption: "The more context, the better the quote." },
  { id: "budget", title: "Estimated budget", caption: "A rough range is enough at this stage." },
  { id: "timeline", title: "Expected timeline", caption: "When would you like this live?" },
  { id: "review", title: "Review and send", caption: "Check your answers before you send them." },
] as const;

const SERVICE_HINTS: Record<string, string> = {
  "Business Website": "A professional site that brings in enquiries",
  "E-commerce": "Sell products online",
  "Custom Web Application": "Dashboards, SaaS and business systems",
  "Website Redesign": "Improve a site you already have",
  "SEO Optimization": "Technical and on-page search work",
  "Website Maintenance": "Updates, fixes and support",
  "Mobile App": "iOS and Android",
  "UI/UX Design": "Interface and experience design",
  Other: "Tell us in your own words",
};

/** Client-side gate for each step. The server re-validates everything. */
function validateStep(step: number, form: FormState): Record<string, string> {
  const invalid: (keyof FormState)[] = [];
  const phone = form.phone.trim();
  const website = form.website.trim();

  if (step === 0 && !form.service) invalid.push("service");
  if (step === 1) {
    if (form.name.trim().length < 2) invalid.push("name");
    if (!EMAIL_PATTERN.test(form.email.trim())) invalid.push("email");
    if (form.business.trim().length > 120) invalid.push("business");
    if (!form.country) invalid.push("country");
    if (website && !WEBSITE_PATTERN.test(website)) invalid.push("website");
    if (phone && !PHONE_PATTERN.test(phone)) invalid.push("phone");
  }
  if (step === 2 && form.details.trim().length < DETAILS_MIN) invalid.push("details");
  if (step === 3 && !form.budget) invalid.push("budget");
  if (step === 4 && !form.timeline) invalid.push("timeline");

  return Object.fromEntries(invalid.map((key) => [key, FIELD_MESSAGES[key]]));
}

/** "$1,500 – $2,500 (USD)", in whichever currency the visitor has chosen. */
function budgetLabel(id: string, currency: CurrencyCode): string {
  const band = BUDGET_BANDS.find((item) => item.id === id);
  if (!band) return "";
  const range = formatBudget(band, currency);
  return band.min ? `${range} (${currency})` : range;
}

const FIELD_STEP: Record<string, number> = {
  service: 0,
  name: 1,
  business: 1,
  email: 1,
  phone: 1,
  website: 1,
  country: 1,
  details: 2,
  budget: 3,
  timeline: 4,
};

export function QuoteForm({
  presetService,
  onClose,
}: {
  presetService?: string;
  /** Given when the form sits in a dialog. Without it, the form is inline. */
  onClose?: () => void;
}) {
  const { currency, setCurrency } = useCurrency();
  const reduce = useReducedMotion();

  const [step, setStep] = useState(presetService ? 1 : 0);
  const [form, setForm] = useState<FormState>({ ...EMPTY, service: presetService ?? "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const submitting = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const shownStep = useRef(step);

  // Announce each new step by moving focus to its heading. Skipped on first
  // render, where the dialog or the page already decides where focus goes.
  useEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;
    headingRef.current?.focus();
  }, [step]);

  // Take the visitor to the first field that needs attention.
  useEffect(() => {
    if (Object.keys(errors).length === 0) return;
    rootRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
  }, [errors]);

  /** The enquiry as a person would read it, with the budget spelled out. */
  const answers: FormState = { ...form, budget: budgetLabel(form.budget, currency) };

  const update = (key: keyof FormState, value: string) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => {
      if (!previous[key]) return previous;
      const next = { ...previous };
      delete next[key];
      return next;
    });
  };

  const handleCountry = (value: string) => {
    update("country", value);
    const match = COUNTRIES.find((country) => country.name === value);
    // UK visitors see budget ranges in pounds, everyone else in dollars. The
    // switch on the budget step still lets them choose.
    if (match && match.code !== "OTHER") setCurrency(currencyForCountry(match.code), "auto");
  };

  const goNext = () => {
    const stepErrors = validateStep(step, form);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    track("quote_step_completed", { step: STEPS[step].id, service: form.service });
    setStep((current) => Math.min(current + 1, STEPS.length - 1));
  };

  const goBack = () => setStep((current) => Math.max(current - 1, 0));

  const submit = async () => {
    if (submitting.current) return;

    // Re-run every gate before hitting the network.
    for (let index = 0; index < STEPS.length - 1; index += 1) {
      const stepErrors = validateStep(index, form);
      if (Object.keys(stepErrors).length > 0) {
        setErrors(stepErrors);
        setStep(index);
        return;
      }
    }

    submitting.current = true;
    setStatus("sending");
    setServerMessage("");

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...answers, [HONEYPOT_FIELD]: honeypot }),
      });
      const data = (await response.json()) as {
        ok: boolean;
        message?: string;
        errors?: Record<string, string>;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
          const firstField = Object.keys(data.errors)[0];
          const target = firstField ? FIELD_STEP[firstField] : undefined;
          if (typeof target === "number") setStep(target);
        }
        setStatus("error");
        setServerMessage(data.message || "Something went wrong. Please try again.");
        return;
      }

      track("quote_submitted", {
        service: form.service,
        budget: answers.budget,
        timeline: form.timeline,
        country: form.country,
      });
      setStatus("success");
    } catch {
      setStatus("error");
      setServerMessage(
        "We could not reach the server. Your answers are still here, so check your connection and try again.",
      );
    } finally {
      submitting.current = false;
    }
  };

  if (status === "success") {
    return <SuccessState form={answers} onClose={onClose} />;
  }

  const progress = ((step + 1) / STEPS.length) * 100;
  const current = STEPS[step];

  return (
    <div ref={rootRef} className={cn("flex flex-col", onClose && "max-h-[90dvh] sm:max-h-[85dvh]")}>
      {/* Header */}
      <div className="shrink-0 border-b border-line bg-white px-5 pt-6 pb-5 sm:px-8 sm:pt-7">
        <h2
          id="quote-title"
          ref={headingRef}
          tabIndex={-1}
          className="pr-12 text-xl font-bold text-ink outline-none sm:text-2xl"
        >
          {current.title}
        </h2>
        <p className="mt-1 text-[13.5px] text-ink/70">{current.caption}</p>

        <div className="mt-5 flex items-center gap-3">
          <div
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-navy/8"
            role="progressbar"
            aria-valuenow={step + 1}
            aria-valuemin={1}
            aria-valuemax={STEPS.length}
            aria-label="Enquiry progress"
          >
            <motion.div
              className="h-full rounded-full bg-gold"
              initial={false}
              animate={{ width: `${progress}%` }}
              transition={{ duration: reduce ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
          <span className="shrink-0 text-[13px] text-ink/70">
            Step {step + 1} of {STEPS.length}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="scroll-slim min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: -18 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
          >
            {step === 0 ? (
              <fieldset>
                <legend className="sr-only">Service required</legend>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {QUOTE_SERVICE_OPTIONS.map((option) => (
                    <OptionCard
                      key={option}
                      name="service"
                      value={option}
                      label={option}
                      description={SERVICE_HINTS[option]}
                      checked={form.service === option}
                      onChange={(value) => {
                        update("service", value);
                        setErrors({});
                      }}
                    />
                  ))}
                </div>
                {errors.service ? (
                  <p role="alert" className="mt-3 text-[12.5px] text-red-600">
                    {errors.service}
                  </p>
                ) : null}
              </fieldset>
            ) : null}

            {step === 1 ? (
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField
                  label="Full name"
                  required
                  autoComplete="name"
                  value={form.name}
                  error={errors.name}
                  onChange={(event) => update("name", event.target.value)}
                  placeholder="Your name"
                />
                <TextField
                  label="Company name"
                  autoComplete="organization"
                  value={form.business}
                  error={errors.business}
                  onChange={(event) => update("business", event.target.value)}
                  placeholder="Your company or brand"
                />
                <TextField
                  label="Business email"
                  type="email"
                  required
                  inputMode="email"
                  autoComplete="email"
                  value={form.email}
                  error={errors.email}
                  onChange={(event) => update("email", event.target.value)}
                  placeholder="you@company.com"
                />
                <SelectField
                  label="Country"
                  required
                  autoComplete="country-name"
                  value={form.country}
                  error={errors.country}
                  onChange={(event) => handleCountry(event.target.value)}
                  options={[
                    { value: "", label: "Select your country" },
                    ...COUNTRIES.map((country) => ({
                      value: country.name,
                      label: country.name,
                    })),
                  ]}
                />
                <TextField
                  label="Current website"
                  type="text"
                  inputMode="url"
                  autoComplete="url"
                  autoCapitalize="none"
                  value={form.website}
                  error={errors.website}
                  onChange={(event) => update("website", event.target.value)}
                  placeholder="example.com"
                />
                <TextField
                  label="Phone or WhatsApp"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={form.phone}
                  error={errors.phone}
                  onChange={(event) => update("phone", event.target.value)}
                  placeholder="Include your country code"
                />
              </div>
            ) : null}

            {step === 2 ? (
              <TextAreaField
                label="Project description"
                required
                maxLength={DETAILS_MAX}
                hint={`At least ${DETAILS_MIN} characters`}
                value={form.details}
                error={errors.details}
                onChange={(event) => update("details", event.target.value)}
                placeholder="What does your business do, what do you need, and what would a good result look like?"
              />
            ) : null}

            {step === 3 ? (
              <>
                <CurrencySelector id="enquiry-currency" className="mb-5" />
                <fieldset>
                  <legend className="sr-only">Estimated project budget</legend>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {BUDGET_BANDS.map((band) => (
                      <OptionCard
                        key={band.id}
                        name="budget"
                        value={band.id}
                        label={formatBudget(band, currency)}
                        checked={form.budget === band.id}
                        onChange={(value) => update("budget", value)}
                      />
                    ))}
                  </div>
                  {errors.budget ? (
                    <p role="alert" className="mt-3 text-[12.5px] text-red-600">
                      {errors.budget}
                    </p>
                  ) : null}
                </fieldset>
              </>
            ) : null}

            {step === 4 ? (
              <fieldset>
                <legend className="sr-only">Timeline</legend>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {TIMELINE_OPTIONS.map((option) => (
                    <OptionCard
                      key={option}
                      name="timeline"
                      value={option}
                      label={option}
                      checked={form.timeline === option}
                      onChange={(value) => update("timeline", value)}
                    />
                  ))}
                </div>
                {errors.timeline ? (
                  <p role="alert" className="mt-3 text-[12.5px] text-red-600">
                    {errors.timeline}
                  </p>
                ) : null}
              </fieldset>
            ) : null}

            {step === 5 ? <Review form={answers} onEdit={(target) => setStep(target)} /> : null}
          </motion.div>
        </AnimatePresence>

        {/* Honeypot: hidden from people, tempting to bots. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor={HONEYPOT_FIELD}>Leave this field empty</label>
          <input
            id={HONEYPOT_FIELD}
            name={HONEYPOT_FIELD}
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </div>

        {status === "error" && serverMessage ? (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4"
          >
            <Icon name="shield" size={16} className="mt-0.5 shrink-0 text-red-500" />
            <div className="min-w-0">
              <p className="text-[13.5px] font-medium text-red-700">{serverMessage}</p>
              <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[14px] font-semibold text-red-800">
                <a
                  href={`mailto:${SITE.email}?subject=${encodeURIComponent(
                    `Project enquiry: ${form.service || "New project"}`,
                  )}&body=${encodeURIComponent(quoteWhatsAppMessage(answers))}`}
                  className="py-1 underline underline-offset-2"
                >
                  Send it by email
                </a>
                <a
                  href={whatsappLink(quoteWhatsAppMessage(answers))}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track("whatsapp_clicked", { source: "quote-error" })}
                  className="py-1 underline underline-offset-2"
                >
                  Send it on WhatsApp
                </a>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {/* Footer */}
      <div className="shrink-0 border-t border-line bg-mist px-5 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          {step > 0 ? (
            <Button variant="ghost" size="md" onClick={goBack} disabled={status === "sending"}>
              Back
            </Button>
          ) : null}

          <div className="ml-auto flex items-center gap-3">
            {step < STEPS.length - 1 ? (
              <Button variant="primary" size="md" arrow onClick={goNext}>
                Continue
              </Button>
            ) : (
              <Button
                variant="gold"
                size="md"
                arrow={status !== "sending"}
                onClick={submit}
                disabled={status === "sending"}
                aria-busy={status === "sending"}
              >
                {status === "sending" ? "Sending…" : "Send Enquiry"}
              </Button>
            )}
          </div>
        </div>
        <p className="mt-3 text-[13px] text-ink/70">
          We use your details only to reply to this enquiry. See our{" "}
          <Link href="/privacy" target="_blank" className="underline underline-offset-2">
            privacy policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

function Review({ form, onEdit }: { form: FormState; onEdit: (step: number) => void }) {
  const rows: { label: string; value: string; step: number }[] = [
    { label: "Service", value: form.service, step: 0 },
    { label: "Name", value: form.name, step: 1 },
    { label: "Company", value: form.business || "—", step: 1 },
    { label: "Email", value: form.email, step: 1 },
    { label: "Country", value: form.country, step: 1 },
    { label: "Website", value: form.website || "—", step: 1 },
    { label: "Phone", value: form.phone || "—", step: 1 },
    { label: "Budget", value: form.budget, step: 3 },
    { label: "Timeline", value: form.timeline, step: 4 },
  ];

  return (
    <div className="space-y-5">
      <dl className="overflow-hidden rounded-xl border border-line">
        {rows.map((row, index) => (
          <div
            key={row.label}
            className={cn(
              "flex items-center gap-4 px-4 py-3",
              index % 2 === 0 ? "bg-white" : "bg-mist",
            )}
          >
            <dt className="w-24 shrink-0 text-[13px] font-medium text-ink/70">{row.label}</dt>
            <dd className="min-w-0 flex-1 break-words text-[14px] font-medium text-ink">
              {row.value}
            </dd>
            <button
              type="button"
              onClick={() => onEdit(row.step)}
              aria-label={`Edit ${row.label.toLowerCase()}`}
              className="shrink-0 text-[12px] font-semibold text-navy underline underline-offset-2 hover:text-navy-600"
            >
              Edit
            </button>
          </div>
        ))}
      </dl>

      <div className="rounded-xl border border-line bg-white p-4">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[13px] font-medium text-ink/70">Project description</p>
          <button
            type="button"
            onClick={() => onEdit(2)}
            aria-label="Edit project description"
            className="text-[12px] font-semibold text-navy underline underline-offset-2"
          >
            Edit
          </button>
        </div>
        <p className="mt-2 text-[14px] leading-relaxed whitespace-pre-line text-ink/70">
          {form.details}
        </p>
      </div>
    </div>
  );
}

function SuccessState({ form, onClose }: { form: FormState; onClose?: () => void }) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // The form this replaces held focus, so hand it to the confirmation.
  useEffect(() => headingRef.current?.focus(), []);

  return (
    <div className="px-6 py-12 text-center sm:px-10 sm:py-14">
      <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-navy text-gold">
        <Icon name="check" size={26} strokeWidth={2.4} />
      </span>

      <h2
        id="quote-title"
        ref={headingRef}
        tabIndex={-1}
        className="mt-6 text-2xl font-bold text-ink outline-none sm:text-3xl"
      >
        Enquiry sent
      </h2>
      <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-ink/75">
        Thank you, {form.name.trim().split(/\s+/)[0]}. We will review your project and reply to{" "}
        <span className="font-semibold break-all text-ink">{form.email.trim()}</span>, typically
        within 24 hours.
      </p>

      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        {onClose ? (
          <Button variant="primary" size="md" onClick={onClose}>
            Close
          </Button>
        ) : (
          <ButtonLink href="/work" variant="primary" size="md">
            Explore our work
          </ButtonLink>
        )}
        <WhatsAppButton
          source="quote-success"
          variant="outline"
          message={quoteWhatsAppMessage(form)}
        >
          Continue on WhatsApp
        </WhatsAppButton>
      </div>
    </div>
  );
}
