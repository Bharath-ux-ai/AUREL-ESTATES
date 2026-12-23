import type { Metadata } from "next";
import Image from "next/image";
import { BRAND_IMAGES } from "@/lib/media";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactCTA } from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: "About",
  description:
    "Discover the architectural vision, design principles, and tropical craftsmanship of AUREL ESTATES in Coimbatore, Tamil Nadu.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About | AUREL ESTATES",
    description: "An approach to better living—contemporary residences inspired by climate, stone, and quiet craft.",
    images: [BRAND_IMAGES.lifestyle.courtyard],
  },
};

const EIGHT_DESIGN_PRINCIPLES = [
  {
    number: "01",
    title: "Climate-First Orientation",
    body: "Every villa plan begins with solar path analysis and prevailing hill breezes across Coimbatore.",
  },
  {
    number: "02",
    title: "Deep Protective Overhangs",
    body: "Generous cantilevered teak and stone eaves temper harsh tropical noon sun and shelter monsoon rains.",
  },
  {
    number: "03",
    title: "Porous Courtyards",
    body: "Internal green and water courts act as natural thermal lungs while bringing daylight into every wing.",
  },
  {
    number: "04",
    title: "Honest Materiality",
    body: "Natural limestone, split basalt, seasoned timber, and brushed bronze replace synthetic cladding.",
  },
  {
    number: "05",
    title: "Restrained Proportion",
    body: "Calm horizontal roof lines and measured ceiling heights create spatial generosity without excess ornament.",
  },
  {
    number: "06",
    title: "Acoustic Stillness",
    body: "Layered garden buffers, timber ceilings, and water courts foster sanctuary from urban noise.",
  },
  {
    number: "07",
    title: "Indoor-Outdoor Continuum",
    body: "Pocketed glazing and flush stone terraces allow living spaces to double effortlessly into verandas.",
  },
  {
    number: "08",
    title: "Living Landscape",
    body: "Native tropical flora frames sightlines, cools surrounding air, and matures gracefully alongside architecture.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section
        data-nav-theme="dark"
        className="relative flex min-h-[76svh] items-end overflow-hidden bg-[#151713] pt-32 pb-16 sm:pb-24"
      >
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={BRAND_IMAGES.lifestyle.courtyard}
            alt="Open-air courtyard dining veranda framed by stone walls and evening greenery"
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            quality={85}
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#151713] via-[#151713]/50 to-[#151713]/75"
          />
        </div>

        <Container className="relative z-10">
          <Reveal>
            <div className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-[#B7A17A]">
              <span aria-hidden="true" className="h-px w-8 bg-[#B7A17A]" />
              <span>About AUREL ESTATES</span>
            </div>
            <h1 className="max-w-4xl font-serif text-[clamp(2.7rem,6.5vw,5.8rem)] leading-[1.01] text-[#FFFFFF]">
              An approach to better living.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed font-light text-[#F2F0E9]/82 sm:text-lg">
              Contemporary luxury residences inspired by nature, thoughtful architecture,
              craftsmanship, and timeless calm in Coimbatore, India.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Brand Introduction & Philosophy */}
      <section data-nav-theme="light" className="bg-[#F2F0E9] py-24 text-[#151713] sm:py-32">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-6">
              <Reveal>
                <SectionHeading
                  index="01"
                  eyebrow="Brand Philosophy"
                  title="Architecture as quiet sanctuary."
                  tone="light"
                />
              </Reveal>
              <Reveal delay={0.1}>
                <div className="space-y-5 text-[15px] leading-[1.85] font-light text-[#151713]/80 sm:text-base">
                  <p>
                    AUREL ESTATES is conceived as a conceptual luxury residential studio rooted in
                    Coimbatore, Tamil Nadu. Our work explores how contemporary architecture can feel
                    deeply tranquil—anchored in shade, breeze, water, and enduring natural texture.
                  </p>
                  <p>
                    Rather than chasing fleeting visual excess, our residences prioritize calm
                    proportion and sensory clarity: the coolness of honed travertine underfoot, the
                    warmth of fluted teak ceilings at twilight, and views that begin indoors and end
                    in lush foliage.
                  </p>
                  <p className="border-l-2 border-[#B7A17A] pl-4 text-xs tracking-[0.06em] text-[#85877E]">
                    Note: All company background, architectural concepts, and residences presented
                    across this site are fictional demonstration material.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal variant="image-mask">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#20221D]">
                  <Image
                    src={BRAND_IMAGES.philosophy.light}
                    alt="Tall architectural corridor with overhead timber louvers and warm afternoon light"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    quality={85}
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Architectural Vision & 08 Design Principles */}
      <section data-nav-theme="dark" className="bg-[#151713] py-24 text-[#F2F0E9] sm:py-32">
        <Container className="space-y-16">
          <Reveal>
            <SectionHeading
              index="02"
              eyebrow="Architectural Vision"
              title="Eight principles guiding every residence."
              description="Our conceptual design framework balances South Indian tropical climate wisdom with clean contemporary geometry."
            />
          </Reveal>

          <div className="grid gap-px border border-[#85877E]/25 bg-[#85877E]/25 sm:grid-cols-2 lg:grid-cols-4">
            {EIGHT_DESIGN_PRINCIPLES.map((principle) => (
              <div key={principle.number} className="bg-[#151713] p-8">
                <span className="font-serif text-2xl text-[#B7A17A]">{principle.number}</span>
                <h3 className="mt-4 font-serif text-2xl text-[#F2F0E9]">{principle.title}</h3>
                <p className="mt-3 text-sm leading-relaxed font-light text-[#F2F0E9]/70">
                  {principle.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Materials & Craftsmanship + Lifestyle & Nature */}
      <section data-nav-theme="dark" className="bg-[#20221D] py-24 text-[#F2F0E9] sm:py-32">
        <Container className="space-y-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal variant="image-mask">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#151713]">
                  <Image
                    src={BRAND_IMAGES.philosophy.materials}
                    alt="Tactile material composition of honed stone, brushed bronze, and fluted teak"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    quality={85}
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
            <div className="space-y-6 lg:col-span-6">
              <Reveal>
                <SectionHeading
                  index="03"
                  eyebrow="Materials & Craftsmanship"
                  title="Finishes chosen to weather with grace."
                />
                <p className="mt-6 text-base leading-[1.85] font-light text-[#F2F0E9]/78">
                  True luxury reveals itself up close: the precise shadow reveal where honed
                  travertine meets oiled Burmese teak, the quiet weight of patinated bronze
                  hardware, and hand-troweled lime walls that soften ambient daylight across the
                  seasons.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="order-2 space-y-6 lg:order-1 lg:col-span-6">
              <Reveal>
                <SectionHeading
                  index="04"
                  eyebrow="Lifestyle & Nature"
                  title="Daily rituals framed by greenery and water."
                />
                <p className="mt-6 text-base leading-[1.85] font-light text-[#F2F0E9]/78">
                  From quiet morning tea overlooking sunken courtyard gardens to evening reflections
                  along black-basalt lap pools, each villa invites a slower, deeply grounded pace
                  of life attuned to Coimbatore’s warm climate.
                </p>
              </Reveal>
            </div>
            <div className="order-1 lg:order-2 lg:col-span-6">
              <Reveal variant="image-mask">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#151713]">
                  <Image
                    src={BRAND_IMAGES.philosophy.nature}
                    alt="Rain-washed tropical courtyard with frangipani tree and dark basalt water basin"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    quality={85}
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <ContactCTA backgroundSrc={BRAND_IMAGES.showcase[1]} />
    </>
  );
}
