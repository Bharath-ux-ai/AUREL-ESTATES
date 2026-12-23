"use client";

import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Info, Loader2, MessageSquare } from "lucide-react";
import { residences } from "@/data/residences";
import { submitEnquiry } from "@/lib/services/enquiries";
import { formatWhatsAppHref, cn } from "@/lib/utils";
import { validateEnquiryPayload, type EnquiryFieldErrors } from "@/lib/validation";
import type { EnquiryPayload, EnquirySubmissionResult } from "@/types/residence";
import { Button } from "@/components/ui/Button";

interface EnquiryFormProps {
  defaultProperty?: string;
  defaultMessage?: string;
  compact?: boolean;
}

export function EnquiryForm({
  defaultProperty = "",
  defaultMessage = "",
  compact = false,
}: EnquiryFormProps) {
  const [renderedAt, setRenderedAt] = useState<number>(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [property, setProperty] = useState(defaultProperty);
  const [preferredContact, setPreferredContact] = useState<"Email" | "Phone" | "WhatsApp">("Email");
  const [message, setMessage] = useState(defaultMessage);
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [errors, setErrors] = useState<EnquiryFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<EnquirySubmissionResult | null>(null);

  useEffect(() => {
    setRenderedAt(Date.now());
  }, []);

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const whatsappHref = formatWhatsAppHref(
    whatsappNumber,
    property
      ? `Hello AUREL ESTATES, I would like to request information regarding ${property}.`
      : "Hello AUREL ESTATES, I would like to schedule a private consultation."
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setResult(null);

    const payload: EnquiryPayload = {
      name,
      email,
      phone,
      property,
      preferredContact,
      message,
      consent,
      honeypot,
      formRenderedAt: renderedAt,
    };

    const validation = validateEnquiryPayload(payload);
    setErrors(validation.errors);

    if (!validation.valid) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitEnquiry(payload);
      setResult(response);
      if (response.status === "submitted") {
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
        setConsent(false);
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn(
        "space-y-6 border border-[#85877E]/25 bg-[#20221D]/70 p-6 sm:p-10",
        compact ? "" : ""
      )}
    >
      <div className="border-b border-[#85877E]/20 pb-5">
        <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#B7A17A]">
          Private Enquiry Form
        </span>
        <p className="mt-2 text-sm font-light text-[#F2F0E9]/72">
          Share your preferences and preferred residence concept.
        </p>
      </div>

      {/* Honeypot anti-spam trap */}
      <div className="hidden" aria-hidden="true">
        <label>
          Company Website
          <input
            type="text"
            name="companyWebsite"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="enquiry-name"
            className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#F2F0E9]/85"
          >
            Full Name <span className="text-[#B7A17A]">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "enquiry-name-error" : undefined}
            placeholder="Your full name"
            className="h-12 border border-[#85877E]/35 bg-[#151713] px-4 text-sm text-[#F2F0E9] placeholder:text-[#85877E]/70 focus:border-[#B7A17A] focus:outline-none"
          />
          {errors.name ? (
            <p id="enquiry-name-error" role="alert" className="text-xs text-[#E5A08B]">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="enquiry-email"
            className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#F2F0E9]/85"
          >
            Email Address <span className="text-[#B7A17A]">*</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "enquiry-email-error" : undefined}
            placeholder="name@example.com"
            className="h-12 border border-[#85877E]/35 bg-[#151713] px-4 text-sm text-[#F2F0E9] placeholder:text-[#85877E]/70 focus:border-[#B7A17A] focus:outline-none"
          />
          {errors.email ? (
            <p id="enquiry-email-error" role="alert" className="text-xs text-[#E5A08B]">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="enquiry-phone"
            className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#F2F0E9]/85"
          >
            Phone Number <span className="text-[#B7A17A]">*</span>
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "enquiry-phone-error" : undefined}
            placeholder="+91 90000 00000"
            className="h-12 border border-[#85877E]/35 bg-[#151713] px-4 text-sm text-[#F2F0E9] placeholder:text-[#85877E]/70 focus:border-[#B7A17A] focus:outline-none"
          />
          {errors.phone ? (
            <p id="enquiry-phone-error" role="alert" className="text-xs text-[#E5A08B]">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="enquiry-property"
            className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#F2F0E9]/85"
          >
            Interested Property
          </label>
          <select
            id="enquiry-property"
            name="property"
            value={property}
            onChange={(e) => setProperty(e.target.value)}
            className="h-12 border border-[#85877E]/35 bg-[#151713] px-4 text-sm text-[#F2F0E9] focus:border-[#B7A17A] focus:outline-none"
          >
            <option value="">General Architectural Consultation</option>
            {residences.map((r) => (
              <option key={r.slug} value={r.name}>
                {r.name} ({r.bedrooms} Bedrooms · Demo)
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#F2F0E9]/85">
          Preferred Contact Method
        </span>
        <div className="grid grid-cols-3 gap-3">
          {(["Email", "Phone", "WhatsApp"] as const).map((method) => (
            <button
              key={method}
              type="button"
              onClick={() => setPreferredContact(method)}
              aria-pressed={preferredContact === method}
              className={cn(
                "h-11 border text-[11px] font-medium uppercase tracking-[0.18em] transition-colors",
                preferredContact === method
                  ? "border-[#B7A17A] bg-[#B7A17A] text-[#151713]"
                  : "border-[#85877E]/35 bg-[#151713] text-[#F2F0E9]/80 hover:border-[#B7A17A]"
              )}
            >
              {method}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="enquiry-message"
          className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#F2F0E9]/85"
        >
          Message <span className="text-[#B7A17A]">*</span>
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "enquiry-message-error" : undefined}
          placeholder="Tell us about your spatial requirements, preferred residence, or questions..."
          className="border border-[#85877E]/35 bg-[#151713] p-4 text-sm text-[#F2F0E9] placeholder:text-[#85877E]/70 focus:border-[#B7A17A] focus:outline-none"
        />
        {errors.message ? (
          <p id="enquiry-message-error" role="alert" className="text-xs text-[#E5A08B]">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            id="enquiry-consent"
            name="consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "enquiry-consent-error" : undefined}
            className="mt-1 h-4 w-4 accent-[#B7A17A]"
          />
          <span className="text-xs leading-relaxed font-light text-[#F2F0E9]/75">
            I consent to AUREL ESTATES processing this enquiry solely for consultation follow-up
            purposes. (Demonstration interface — no external marketing transmission occurs.)
          </span>
        </label>
        {errors.consent ? (
          <p id="enquiry-consent-error" role="alert" className="text-xs text-[#E5A08B]">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-4 border-t border-[#85877E]/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          variant="primary"
          disabled={submitting}
          withArrow={!submitting}
          className="w-full sm:w-auto"
        >
          {submitting ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
              <span>Sending Enquiry...</span>
            </span>
          ) : (
            "Submit Enquiry"
          )}
        </Button>

        {whatsappHref ? (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-[#B7A17A]/60 px-5 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#B7A17A] transition-colors hover:bg-[#B7A17A] hover:text-[#151713]"
          >
            <MessageSquare aria-hidden="true" className="h-3.5 w-3.5" />
            <span>WhatsApp Desk</span>
          </a>
        ) : (
          <span
            aria-disabled="true"
            className="inline-flex items-center justify-center gap-2 border border-[#85877E]/30 px-4 py-3 text-[10px] uppercase tracking-[0.18em] text-[#85877E]"
          >
            <MessageSquare aria-hidden="true" className="h-3.5 w-3.5" />
            <span>WhatsApp: Demo (Not Configured)</span>
          </span>
        )}
      </div>

      {/* Live Submission Result Banner */}
      {result ? (
        <div
          role="status"
          aria-live="polite"
          className={cn(
            "flex items-start gap-3 border p-4 text-sm font-light",
            result.status === "submitted"
              ? "border-[#B7A17A]/55 bg-[#B7A17A]/10 text-[#F2F0E9]"
              : result.status === "demo"
                ? "border-[#B7A17A]/40 bg-[#151713] text-[#F2F0E9]/90"
                : "border-[#E5A08B]/50 bg-[#E5A08B]/10 text-[#F2F0E9]"
          )}
        >
          {result.status === "submitted" ? (
            <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#B7A17A]" />
          ) : result.status === "demo" ? (
            <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#B7A17A]" />
          ) : (
            <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#E5A08B]" />
          )}
          <div>
            <p>{result.message}</p>
            {result.referenceId ? (
              <p className="mt-1 text-xs text-[#B7A17A]">Reference ID: {result.referenceId}</p>
            ) : null}
          </div>
        </div>
      ) : null}
    </form>
  );
}
