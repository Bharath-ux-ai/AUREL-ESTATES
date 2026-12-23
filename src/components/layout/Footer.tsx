import Link from "next/link";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import { residences } from "@/data/residences";
import { formatWhatsAppHref } from "@/lib/utils";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const whatsappHref = formatWhatsAppHref(
    whatsappNumber,
    "Hello AUREL ESTATES, I would like to enquire about your architectural residences."
  );

  return (
    <footer
      data-nav-theme="dark"
      className="border-t border-[#85877E]/25 bg-[#151713] pt-20 pb-12 text-[#F2F0E9]"
    >
      <Container>
        <div className="grid gap-12 pb-16 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="space-y-5 lg:col-span-5">
            <Link href="/" className="inline-block">
              <p className="font-serif text-3xl tracking-[0.16em] text-[#F2F0E9] sm:text-4xl">
                AUREL ESTATES
              </p>
            </Link>
            <p className="font-serif text-xl italic text-[#B7A17A]">
              Beyond Living. Into Architecture.
            </p>
            <p className="max-w-md text-sm leading-relaxed font-light text-[#F2F0E9]/70">
              AUREL ESTATES imagines contemporary luxury residences rooted in natural stone,
              filtered daylight, tropical landscape, and quiet architectural permanence.
            </p>
            <p className="inline-block border border-[#85877E]/30 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#85877E]">
              Architectural Demonstration Portfolio · Fictional Content
            </p>
          </div>

          {/* Navigation Column */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div className="space-y-4">
              <h3 className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B7A17A]">
                Navigation
              </h3>
              <ul className="space-y-3 text-sm font-light text-[#F2F0E9]/80">
                <li>
                  <Link href="/residences" className="transition-colors hover:text-[#B7A17A]">
                    Residences
                  </Link>
                </li>
                <li>
                  <Link href="/architecture" className="transition-colors hover:text-[#B7A17A]">
                    Architecture
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="transition-colors hover:text-[#B7A17A]">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="transition-colors hover:text-[#B7A17A]">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B7A17A]">
                Conceptual Villas
              </h3>
              <ul className="space-y-3 text-sm font-light text-[#F2F0E9]/80">
                {residences.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/residences/${r.slug}`}
                      className="transition-colors hover:text-[#B7A17A]"
                    >
                      {r.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 space-y-4 sm:col-span-1">
              <h3 className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B7A17A]">
                Studio Desk
              </h3>
              <div className="space-y-3 text-sm font-light text-[#F2F0E9]/80">
                <p>Coimbatore, Tamil Nadu, India</p>
                <p className="text-xs text-[#85877E]">
                  Email placeholder: Official studio address to be published upon launch.
                </p>
                <p className="text-xs text-[#85877E]">
                  Social channels: Editorial journal &amp; Instagram links pending launch.
                </p>
                <div className="pt-1">
                  {whatsappHref ? (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[#B7A17A]/60 px-3.5 py-2 text-[11px] uppercase tracking-[0.18em] text-[#B7A17A] transition-colors hover:bg-[#B7A17A] hover:text-[#151713]"
                    >
                      <MessageSquare aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>WhatsApp Enquiry</span>
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="inline-flex items-center gap-2 border border-[#85877E]/30 px-3.5 py-2 text-[10px] uppercase tracking-[0.18em] text-[#85877E]"
                    >
                      <MessageSquare aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>WhatsApp: Demo (Not Configured)</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Bottom Bar */}
        <div className="flex flex-col gap-4 border-t border-[#85877E]/20 pt-8 text-xs text-[#85877E] md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} AUREL ESTATES. Fictional architectural demonstration
            experience; all residence concepts and metrics are illustrative placeholders.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/contact#privacy" className="transition-colors hover:text-[#F2F0E9]">
              Privacy Policy &amp; Consent
            </Link>
            <Link href="/contact" className="transition-colors hover:text-[#F2F0E9]">
              Private Enquiries
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
