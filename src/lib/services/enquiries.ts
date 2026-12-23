import { getSupabaseClient } from "@/lib/supabase/client";
import { validateEnquiryPayload } from "@/lib/validation";
import type { EnquiryPayload, EnquirySubmissionResult } from "@/types/residence";

/**
 * Backend-ready enquiry submission service.
 * Supports:
 * 1) Direct Supabase `enquiries` table insert when NEXT_PUBLIC_SUPABASE_URL & ANON_KEY are set
 * 2) Custom HTTP POST endpoint via NEXT_PUBLIC_FORM_ENDPOINT
 * 3) Honest, non-deceptive Demo Mode when neither backend is connected
 */
export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquirySubmissionResult> {
  const validation = validateEnquiryPayload(payload);

  if (!validation.valid) {
    return {
      status: "error",
      provider: "none",
      message: "Please review the highlighted fields before submitting.",
    };
  }

  if (validation.isSpamLikely) {
    // Reject silently without confirming database storage
    return {
      status: "error",
      provider: "none",
      message: "Submission could not be processed. Please wait a moment and try again.",
    };
  }

  const cleanRecord = {
    name: payload.name.trim(),
    email: payload.email.trim(),
    phone: payload.phone.trim(),
    interested_property: payload.property || "General Consultation",
    preferred_contact: payload.preferredContact,
    message: payload.message.trim(),
    consent_accepted: payload.consent,
    submitted_at: new Date().toISOString(),
  };

  // Path 1: Supabase backend integration
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("enquiries")
        .insert([cleanRecord])
        .select("id")
        .single();

      if (error) {
        return {
          status: "error",
          provider: "supabase",
          message:
            "We could not record your enquiry right now. Please verify connectivity and try again.",
        };
      }

      return {
        status: "submitted",
        provider: "supabase",
        message: "Thank you. Your enquiry has been recorded and our team will respond shortly.",
        referenceId: data?.id ? String(data.id) : undefined,
      };
    } catch {
      return {
        status: "error",
        provider: "supabase",
        message: "Unable to connect to the enquiry service. Please try again.",
      };
    }
  }

  // Path 2: Custom HTTP webhook/API endpoint
  const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim();
  if (endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cleanRecord),
      });

      if (!response.ok) {
        return {
          status: "error",
          provider: "endpoint",
          message: "Your enquiry could not be delivered (server error). Please try again.",
        };
      }

      return {
        status: "submitted",
        provider: "endpoint",
        message: "Thank you. Your enquiry has been sent.",
      };
    } catch {
      return {
        status: "error",
        provider: "endpoint",
        message: "Network error while sending your enquiry. Please try again.",
      };
    }
  }

  // Path 3: Honest Demo State — never pretend a local submission was stored
  return {
    status: "demo",
    provider: "none",
    message:
      "Demo mode active: your enquiry passed validation locally, but no backend database or form endpoint is connected yet, so nothing was transmitted or stored.",
  };
}
