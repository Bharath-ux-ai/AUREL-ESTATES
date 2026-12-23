import type { Metadata } from "next";
import { MapPin, MessageSquare, ShieldCheck } from "lucide-react";
import { formatWhatsAppHref } from "@/lib/utils";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { EnquiryForm } from "@/components/contact/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Begin a private conversation with AUREL ESTATES regarding our conceptual tropical luxury residences in Coimbatore, Tamil Nadu.",
  alternates: {
    canonical: "/contact",
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ property?: string; brief?: string }>;
}) {
  const resolvedParams = await searchParams;
  const defaultProperty = typeof resolvedParams.property === "string" ? resolvedParams.property : "";
  const defaultBrief = typeof resolvedParams.brief === "string" ? resolvedParams.brief : "";

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const whatsappHref = formatWhatsAppHref(
    whatsappNumber,
    "Hello AUREL ESTATES, I would like to initiate a private consultation."
  );
  const supabaseReady = isSupabaseConfigured();
  const customEndpointReady = Boolean(process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim());

  return (
    <section
      data-nav-theme="dark"
      className="min-h-screen bg-[#151713] pt-36 pb-24 text-[#F2F0E9] sm:pt-44 sm:pb-32"
    >
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Contact Introduction & Studio Info */}
          <div className="space-y-10 lg:col-span-5">
            <Reveal>
              <div className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-[#B7A17A]">
                <span aria-hidden="true" className="h-px w-8 bg-[#B7A17A]" />
                <span>Private Desk</span>
              </div>
              <h1 className="font-serif text-[clamp(2.6rem,5.5vw,4.8rem)] leading-[1.03] text-[#FFFFFF]">
                Let’s begin a conversation.
              </h1>
              <p className="mt-6 text-base leading-[1.85] font-light text-[#F2F0E9]/78">
                Whether exploring The Solara Residence, The Verdant House, or The Aurel Signature,
                share how you envision living in Coimbatore and our consultation desk will guide
                next steps.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="space-y-6 border-t border-[#85877E]/25 pt-8">
                <div className="flex items-start gap-4">
                  <MapPin aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#B7A17A]" />
                  <div>
                    <h2 className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#B7A17A]">
                      Studio Location
                    </h2>
                    <p className="mt-1 text-sm font-light text-[#F2F0E9]/85">
                      Coimbatore, Tamil Nadu, India
                    </p>
                    <p className="mt-1 text-xs text-[#85877E]">
                      Fictional demonstration brand — street address and direct telephone lines are
                      intentionally omitted.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MessageSquare
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 shrink-0 text-[#B7A17A]"
                  />
                  <div>
                    <h2 className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#B7A17A]">
                      WhatsApp Concierge
                    </h2>
                    {whatsappHref ? (
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-block border border-[#B7A17A] px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-[#B7A17A] transition-colors hover:bg-[#B7A17A] hover:text-[#151713]"
                      >
                        Message on WhatsApp →
                      </a>
                    ) : (
                      <p className="mt-1 text-xs leading-relaxed text-[#85877E]">
                        Demo state: set{" "}
                        <code className="text-[#F2F0E9]/80">NEXT_PUBLIC_WHATSAPP_NUMBER</code> in
                        your environment configuration to activate direct WhatsApp routing.
                      </p>
                    )}
                  </div>
                </div>

                <div id="privacy" className="flex items-start gap-4">
                  <ShieldCheck
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 shrink-0 text-[#B7A17A]"
                  />
                  <div>
                    <h2 className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#B7A17A]">
                      Backend &amp; Privacy Notice
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#85877E]">
                      Submission Mode:{" "}
                      <span className="text-[#F2F0E9]/85">
                        {supabaseReady
                          ? "Supabase Active"
                          : customEndpointReady
                            ? "Custom Form Endpoint Active"
                            : "Transparent Local Demo Mode"}
                      </span>
                      . Until Supabase or a form endpoint is connected, validation runs client-side
                      and no personal data is transmitted externally.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.12}>
              <EnquiryForm defaultProperty={defaultProperty} defaultMessage={defaultBrief} />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
