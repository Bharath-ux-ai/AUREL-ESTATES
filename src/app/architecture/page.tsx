import type { Metadata } from "next";
import Image from "next/image";
import { BRAND_IMAGES } from "@/lib/media";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArchitectureGallery } from "@/components/architecture/ArchitectureGallery";
import { MaterialPalette } from "@/components/architecture/MaterialPalette";
import { ContactCTA } from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: "Architecture",
  description:
    "Explore the contemporary tropical architecture of AUREL ESTATES—passive shading, natural stone, warm timber, daylighting, and landscape integration.",
  alternates: {
    canonical: "/architecture",
  },
  openGraph: {
    title: "Architecture | AUREL ESTATES",
    description:
      "Where design meets purpose—contemporary tropical modern architecture crafted for Coimbatore.",
    images: [BRAND_IMAGES.showcase[2]],
  },
};

const DISCIPLINES = [
  {
    index: "01",
    eyebrow: "Architectural Approach",
    title: "Listening to site, sun, and wind.",
    body: "Before sketching a roof plane, our conceptual process charts Coimbatore’s solar angles, monsoon wind direction, and existing tree canopies—turning climate constraints into spatial poetry.",
    image: BRAND_IMAGES.showcase[0],
    alt: "Elevated dusk perspective of interlocking villa pavilions amidst green hillside canopy",
  },
  {
    index: "02",
    eyebrow: "Contemporary Tropical Architecture",
    title: "Deep overhangs and porous horizons.",
    body: "Cantilevered limestone slabs and deep timber soffits allow floor-to-ceiling glazing to remain completely retracted without exposing living salons to harsh tropical glare.",
    image: BRAND_IMAGES.residences.solaraExterior,
    alt: "Cantilevered contemporary tropical villa exterior with shaded terraces and lap pool",
  },
  {
    index: "03",
    eyebrow: "Natural Materials",
    title: "Limestone, basalt, teak, and bronze.",
    body: "Every surface favors tactile authenticity: honed travertine slabs that stay cool underfoot, acoustic fluted Burmese teak ceilings, and dark bronze architectural framing.",
    image: BRAND_IMAGES.philosophy.materials,
    alt: "Detail of limestone wall meeting fluted Burmese teak joinery and brushed bronze reveal",
  },
  {
    index: "04",
    eyebrow: "Light & Space",
    title: "Choreographed daylight and twilight glow.",
    body: "Zenithal timber louvers trace shifting sunlight geometry across plaster walls by afternoon, transitioning softly to warm architectural grazing illumination after dusk.",
    image: BRAND_IMAGES.philosophy.light,
    alt: "Daylit villa gallery corridor beneath slatted overhead timber pergola",
  },
  {
    index: "05",
    eyebrow: "Landscape Integration",
    title: "Gardens interwoven into the plan.",
    body: "Water courts, moss-bordered basalt stepping stones, and frangipani courtyards bring living tropical nature directly into the central spine of every residence.",
    image: BRAND_IMAGES.philosophy.nature,
    alt: "Private courtyard garden with frangipani tree, ferns, and water reflection court",
  },
  {
    index: "06",
    eyebrow: "Craftsmanship",
    title: "Precision at every architectural junction.",
    body: "Flush floor tracks, concealed drainage channels, recessed shadow gaps, and bespoke timber joinery keep focus entirely on space, proportion, and calm stillness.",
    image: BRAND_IMAGES.showcase[3],
    alt: "Double-height living room seamlessly joining travertine deck and pool horizon",
  },
];

export default function ArchitecturePage() {
  return (
    <>
      {/* Hero */}
      <section
        data-nav-theme="dark"
        className="relative flex min-h-[78svh] items-end overflow-hidden bg-[#151713] pt-32 pb-16 sm:pb-24"
      >
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={BRAND_IMAGES.showcase[2]}
            alt="Cantilevered contemporary tropical glass and limestone pavilion overlooking infinity water"
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            quality={85}
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#151713] via-[#151713]/45 to-[#151713]/70"
          />
        </div>

        <Container className="relative z-10">
          <Reveal>
            <div className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-[#B7A17A]">
              <span aria-hidden="true" className="h-px w-8 bg-[#B7A17A]" />
              <span>Architectural Language</span>
            </div>
            <h1 className="max-w-4xl font-serif text-[clamp(2.7rem,6.5vw,5.8rem)] leading-[1.01] text-[#FFFFFF]">
              Where design meets purpose.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed font-light text-[#F2F0E9]/82 sm:text-lg">
              A contemporary tropical discipline shaped by climate, honest materials, and enduring
              quietness.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Architectural Disciplines Alternating Editorial Rhythm */}
      <section data-nav-theme="dark" className="bg-[#151713] py-20 text-[#F2F0E9] sm:py-28">
        <Container className="space-y-24 lg:space-y-32">
          {DISCIPLINES.map((item, index) => {
            const reverse = index % 2 === 1;
            return (
              <div
                key={item.index}
                className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16"
              >
                <div className={reverse ? "lg:order-2 lg:col-span-5" : "lg:col-span-5"}>
                  <Reveal>
                    <SectionHeading
                      index={item.index}
                      eyebrow={item.eyebrow}
                      title={item.title}
                    />
                    <p className="mt-6 text-base leading-[1.85] font-light text-[#F2F0E9]/76">
                      {item.body}
                    </p>
                  </Reveal>
                </div>

                <div className={reverse ? "lg:order-1 lg:col-span-7" : "lg:col-span-7"}>
                  <Reveal variant="image-mask">
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#20221D]">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        quality={85}
                        className="object-cover"
                      />
                    </div>
                  </Reveal>
                </div>
              </div>
            );
          })}
        </Container>
      </section>

      {/* Large Architectural Image Gallery */}
      <section
        data-nav-theme="dark"
        className="border-t border-[#85877E]/20 bg-[#20221D] py-24 text-[#F2F0E9] sm:py-32"
      >
        <Container className="space-y-12">
          <Reveal>
            <SectionHeading
              index="07"
              eyebrow="Visual Archive"
              title="Architectural Studies Gallery"
              description="Filter conceptual plates across exterior elevations, courtyard sanctuaries, interiors, and material junctions."
            />
          </Reveal>

          <ArchitectureGallery />
        </Container>
      </section>

      <section
        data-nav-theme="dark"
        className="border-t border-[#85877E]/20 bg-[#151713] py-20 text-[#F2F0E9] sm:py-28"
      >
        <Container>
          <MaterialPalette />
        </Container>
      </section>

      <ContactCTA backgroundSrc={BRAND_IMAGES.heroPoster} />
    </>
  );
}
