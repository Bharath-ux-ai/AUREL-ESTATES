import type { Metadata } from "next";
import Image from "next/image";
import { BRAND_IMAGES } from "@/lib/media";
import { getResidences } from "@/lib/services/residences";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { ResidenceGrid } from "@/components/residence/ResidenceGrid";
import { ResidenceComparison } from "@/components/residence/ResidenceComparison";
import { ContactCTA } from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: "Residences",
  description:
    "Explore conceptual luxury villas by AUREL ESTATES in Coimbatore—The Solara Residence, The Verdant House, and The Aurel Signature.",
  alternates: {
    canonical: "/residences",
  },
  openGraph: {
    title: "Residences | AUREL ESTATES",
    description:
      "Explore thoughtfully designed conceptual tropical modern residences by AUREL ESTATES in Coimbatore.",
    images: [BRAND_IMAGES.showcase[0]],
  },
};

export default async function ResidencesPage() {
  const residences = await getResidences();

  return (
    <>
      {/* Editorial Residences Hero */}
      <section
        data-nav-theme="dark"
        className="relative flex min-h-[68svh] items-end overflow-hidden bg-[#151713] pt-32 pb-16 sm:pb-24"
      >
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={BRAND_IMAGES.showcase[0]}
            alt="Aerial twilight view of contemporary stone and timber luxury residences amidst greenery"
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            quality={85}
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#151713] via-[#151713]/55 to-[#151713]/75"
          />
        </div>

        <Container className="relative z-10">
          <Reveal>
            <div className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-[#B7A17A]">
              <span aria-hidden="true" className="h-px w-8 bg-[#B7A17A]" />
              <span>Coimbatore Portfolio (Demo)</span>
            </div>
            <h1 className="max-w-3xl font-serif text-[clamp(2.6rem,6vw,5.4rem)] leading-[1.02] text-[#FFFFFF]">
              Find a place that feels like yours.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed font-light text-[#F2F0E9]/82 sm:text-lg">
              Explore thoughtfully designed residences by AUREL ESTATES.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Filterable Residence Catalog */}
      <section data-nav-theme="dark" className="bg-[#151713] py-16 text-[#F2F0E9] sm:py-24">
        <Container className="space-y-20">
          <ResidenceGrid residences={residences} />
          <ResidenceComparison residences={residences} />
        </Container>
      </section>

      <ContactCTA backgroundSrc={BRAND_IMAGES.heroPoster} />
    </>
  );
}
