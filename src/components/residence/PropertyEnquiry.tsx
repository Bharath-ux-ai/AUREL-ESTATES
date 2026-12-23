import { EnquiryForm } from "@/components/contact/EnquiryForm";

interface PropertyEnquiryProps {
  residenceName: string;
}

export function PropertyEnquiry({ residenceName }: PropertyEnquiryProps) {
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
      <div className="space-y-4 lg:col-span-5">
        <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B7A17A]">
          11 · Private Enquiry
        </span>
        <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[1.08] text-[#F2F0E9]">
          Enquire about {residenceName}.
        </h2>
        <p className="text-sm leading-relaxed font-light text-[#F2F0E9]/75 sm:text-base">
          Request the architectural dossier or schedule an exploratory conversation regarding this
          conceptual Coimbatore villa.
        </p>
        <p className="border-l border-[#85877E]/40 pl-4 text-xs leading-relaxed text-[#85877E]">
          Demonstration form: validated locally and structured for Supabase integration via
          environment variables.
        </p>
      </div>

      <div className="lg:col-span-7">
        <EnquiryForm defaultProperty={residenceName} compact />
      </div>
    </div>
  );
}
