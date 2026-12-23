import type { EnquiryPayload } from "@/types/residence";

export type EnquiryFieldErrors = Partial<
  Record<"name" | "email" | "phone" | "property" | "preferredContact" | "message" | "consent", string>
>;

export function validateEnquiryPayload(payload: EnquiryPayload): {
  valid: boolean;
  errors: EnquiryFieldErrors;
  isSpamLikely: boolean;
} {
  const errors: EnquiryFieldErrors = {};

  if (!payload.name || payload.name.trim().length < 2) {
    errors.name = "Please enter your full name (at least 2 characters).";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!payload.email || !emailRegex.test(payload.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  const digitsOnly = (payload.phone || "").replace(/[^\d]/g, "");
  if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = "Please enter a valid 10 to 15 digit phone number.";
  }

  if (!payload.message || payload.message.trim().length < 10) {
    errors.message = "Please share a brief note about your enquiry (at least 10 characters).";
  }

  if (!payload.consent) {
    errors.consent = "Please confirm consent so our studio may respond to your enquiry.";
  }

  // Honeypot trap or impossibly fast automated submission (< 1.2s)
  const tooFast =
    typeof payload.formRenderedAt === "number" && Date.now() - payload.formRenderedAt < 1200;
  const isSpamLikely = Boolean(payload.honeypot?.trim()) || tooFast;

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    isSpamLikely,
  };
}
