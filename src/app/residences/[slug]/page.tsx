import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Layers, MapPin, Shield, Sun, Trees, Waves, Wind } from "lucide-react";
import { residences as staticResidences } from "@/data/residences";
import { getResidenceBySlug, getResidences } from "@/lib/services/residences";
import { formatSqFt, getSiteUrl } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { PropertySpecs } from "@/components/residence/PropertySpecs";
import { ResidenceGallery } from "@/components/residence/ResidenceGallery";
import { ConceptualFloorPlan } from "@/components/residence/ConceptualFloorPlan";
import { PropertyEnquiry } from "@/components/residence/PropertyEnquiry";
import { ResidenceCard } from "@/components/residence/ResidenceCard";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const AMENITY_ICONS = {
  waves: Waves,
  trees: Trees,
  sun: Sun,
  wind: Wind,
  layers: Layers,
  shield: Shield,
};

export function generateStaticParams() {
  return staticResidences.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const residence = await getResidenceBySlug(slug);

  if (!residence) {
    return {
      title: "Residence Not Found",
    };
  }

  return {
    title: residence.name,
    description: `${residence.name} — ${residence.propertyType} concept in ${residence.location} (${residence.bedrooms} bedrooms, ${formatSqFt(residence.builtUpAreaSqFt)} demo specification).`,
    alternates: {
      canonical: `/residences/${residence.slug}`,
    },
    openGraph: {
      title: `${residence.name} | AUREL ESTATES`,
      description: residence.introduction,
      images: [
        {
          url: residence.heroImage.src,
          alt: residence.heroImage.alt,
        },
      ],
    },
  };
}

export default async function ResidenceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [residence, allResidences] = await Promise.all([
    getResidenceBySlug(slug),
    getResidences(),
  ]);

  if (!residence) {
    notFound();
  }

  const related = allResidences.filter((item) => item.slug !== residence.slug);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Residence",
    name: residence.name,
    description: `${residence.introduction} (Fictional demonstration concept)`,
    url: `${getSiteUrl()}/residences/${residence.slug}`,
    image: `${getSiteUrl()}${residence.heroImage.src}`,
    numberOfRooms: residence.bedrooms,
    floorSize: {
      "@type": "QuantitativeValue",
      value: residence.builtUpAreaSqFt,
      unitText: "SQFT",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* 01. Full-Screen Property Hero */}
      <section
        data-nav-theme="dark"
        className="relative flex min-h-[92svh] items-end overflow-hidden bg-[#151713] pt-28 pb-16 sm:pb-24"
      >
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={residence.heroImage.src}
            alt={residence.heroImage.alt}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            quality={85}
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#151713] via-[#151713]/45 to-[#151713]/65"
          />
        </div>

        <Container className="relative z-10">
          <Link
            href="/residences"
            className="mb-8 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F2F0E9]/80 transition-colors hover:text-[#B7A17A]"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Back to Residences</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em] text-[#B7A17A]">
            <span>{residence.availabilityStatus}</span>
            <span aria-hidden="true" className="text-[#85877E]">
              ·
            </span>
            <span>{residence.precinct}</span>
          </div>

          <h1 className="mt-4 max-w-4xl font-serif text-[clamp(2.8rem,7vw,6.2rem)] leading-[0.98] text-[#FFFFFF]">
            {residence.name}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed font-light text-[#F2F0E9]/85 sm:text-lg">
            {residence.subtitle} — {residence.concept}
          </p>
        </Container>
      </section>

      {/* 02 & 03 & 04. Introduction, Overview & Specifications */}
      <section data-nav-theme="dark" className="bg-[#151713] py-20 text-[#F2F0E9] sm:py-28">
        <Container className="space-y-16">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B7A17A]">
                  02 · Property Introduction
                </span>
                <h2 className="mt-4 font-serif text-3xl leading-[1.15] text-[#F2F0E9] sm:text-4xl">
                  {residence.introduction}
                </h2>
              </Reveal>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <Reveal delay={0.1}>
                <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B7A17A]">
                  03 · Architectural Overview
                </span>
                <p className="mt-4 text-base leading-[1.85] font-light text-[#F2F0E9]/80">
                  {residence.overview}
                </p>
              </Reveal>
            </div>
          </div>

          <div className="space-y-6 pt-4">
            <span className="block text-[11px] font-medium uppercase tracking-[0.24em] text-[#B7A17A]">
              04 · Conceptual Specifications
            </span>
            <PropertySpecs residence={residence} />
          </div>
        </Container>
      </section>

      {/* 05. Large Architectural Gallery */}
      <section
        data-nav-theme="dark"
        className="border-t border-[#85877E]/20 bg-[#20221D] py-20 text-[#F2F0E9] sm:py-28"
      >
        <Container className="space-y-10">
          <Reveal>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B7A17A]">
                  05 · Exterior &amp; Context
                </span>
                <h2 className="mt-3 font-serif text-4xl text-[#F2F0E9]">Architectural Gallery</h2>
              </div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#85877E]">
                Click any frame to inspect full-screen
              </p>
            </div>
          </Reveal>

          <ResidenceGallery items={residence.architectureGallery} title="Architecture" />
        </Container>
      </section>

      {/* 06. Interior Gallery */}
      <section
        data-nav-theme="dark"
        className="border-t border-[#85877E]/20 bg-[#151713] py-20 text-[#F2F0E9] sm:py-28"
      >
        <Container className="space-y-10">
          <Reveal>
            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B7A17A]">
              06 · Material &amp; Spatial Interiors
            </span>
            <h2 className="mt-3 font-serif text-4xl text-[#F2F0E9]">Interior Perspectives</h2>
          </Reveal>

          <ResidenceGallery items={residence.interiorGallery} title="Interiors" />
        </Container>
      </section>

      {/* 07 & 08. Architectural Highlights & Amenities (Warm Ivory Split Contrast) */}
      <section
        data-nav-theme="light"
        className="bg-[#F2F0E9] py-20 text-[#151713] sm:py-28"
      >
        <Container className="space-y-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B7A17A]">
                  07 · Design Craft
                </span>
                <h2 className="mt-3 font-serif text-4xl text-[#151713] sm:text-5xl">
                  Architectural Highlights
                </h2>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <ul className="divide-y divide-[#151713]/15 border-y border-[#151713]/15">
                {residence.highlights.map((highlight, idx) => (
                  <li key={highlight} className="flex items-start gap-6 py-5">
                    <span className="font-serif text-xl text-[#B7A17A]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[15px] leading-relaxed font-light text-[#151713]/82">
                      {highlight}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-10 border-t border-[#151713]/15 pt-16">
            <div>
              <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B7A17A]">
                08 · Environmental &amp; Living Features
              </span>
              <h2 className="mt-3 font-serif text-4xl text-[#151713]">Conceptual Amenities</h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {residence.amenities.map((amenity) => {
                const Icon = AMENITY_ICONS[amenity.icon];
                return (
                  <div
                    key={amenity.label}
                    className="border border-[#151713]/15 bg-white/45 p-7"
                  >
                    <Icon aria-hidden="true" className="h-5 w-5 text-[#B7A17A]" />
                    <h3 className="mt-5 font-serif text-2xl text-[#151713]">
                      {amenity.label}
                    </h3>
                    <p className="mt-2 text-sm font-light text-[#151713]/72">
                      {amenity.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* 09 & 10. Floor Plan Placeholder & Location Context */}
      <section
        data-nav-theme="dark"
        className="border-t border-[#85877E]/25 bg-[#20221D] py-20 text-[#F2F0E9] sm:py-28"
      >
        <Container className="grid gap-14 lg:grid-cols-12">
          {/* 09. Floor Plan Section */}
          <div className="space-y-6 lg:col-span-7">
            <div>
              <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B7A17A]">
                09 · Spatial Zoning
              </span>
              <h2 className="mt-3 font-serif text-4xl text-[#F2F0E9]">Floor Plan</h2>
            </div>

            <ConceptualFloorPlan slug={residence.slug} floorPlan={residence.floorPlan} />
          </div>

          {/* 10. Location Section */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B7A17A]">
                10 · Setting &amp; Orientation
              </span>
              <h2 className="mt-3 font-serif text-4xl text-[#F2F0E9]">Location</h2>
            </div>

            <div className="border border-[#85877E]/25 bg-[#151713] p-7 sm:p-9">
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#B7A17A]">
                <MapPin aria-hidden="true" className="h-4 w-4" />
                <span>{residence.locationContext.heading}</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed font-light text-[#F2F0E9]/78">
                {residence.locationContext.summary}
              </p>

              <ul className="mt-6 space-y-3 border-t border-[#85877E]/20 pt-5 text-xs leading-relaxed text-[#85877E]">
                {residence.locationContext.notes.map((note) => (
                  <li key={note}>— {note}</li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 11. Property Enquiry Form */}
      <section
        data-nav-theme="dark"
        className="border-t border-[#85877E]/20 bg-[#151713] py-20 text-[#F2F0E9] sm:py-28"
      >
        <Container>
          <PropertyEnquiry residenceName={residence.name} />
        </Container>
      </section>

      {/* 12. Related Properties */}
      <section
        data-nav-theme="dark"
        className="border-t border-[#85877E]/20 bg-[#20221D] py-20 text-[#F2F0E9] sm:py-28"
      >
        <Container>
          <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B7A17A]">
                12 · Continue Exploring
              </span>
              <h2 className="mt-3 font-serif text-4xl text-[#F2F0E9]">Related Residences</h2>
            </div>
            <Link
              href="/residences"
              className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#B7A17A] transition-colors hover:text-[#F2F0E9]"
            >
              View All Concepts →
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {related.map((item, idx) => (
              <ResidenceCard key={item.slug} residence={item} index={idx} variant="catalog" />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
