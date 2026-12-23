import Image from "next/image";
import { BRAND_IMAGES } from "@/lib/media";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Lifestyle() {
  return (
    <section
      data-nav-theme="dark"
      className="relative overflow-hidden bg-[#20221D] py-24 text-[#F2F0E9] sm:py-36 lg:py-44"
    >
      <Container>
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading
                index="07"
                eyebrow="Atmosphere & Living"
                title="Find your own rhythm."
                description="Mornings shaded beneath slatted teak pergolas, unhurried afternoons beside private garden courts, and dusk gatherings open to soft Coimbatore breezes."
              />
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <Reveal delay={0.08}>
              <Button href="/architecture" variant="outline">
                Explore Spatial Craft
              </Button>
            </Reveal>
          </div>
        </div>

        <div className="relative mt-14 grid items-center gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <Reveal>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#151713]">
                <Image
                  src={BRAND_IMAGES.lifestyle.terrace}
                  alt="Shaded outdoor villa veranda terrace with ivory linen lounge, travertine coffee table, and tropical palms"
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  quality={85}
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          <div className="space-y-8 lg:col-span-4">
            <Reveal delay={0.08}>
              <div className="hidden border border-[#85877E]/30 bg-[#151713] p-2 lg:block">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={BRAND_IMAGES.residences.solaraLiving}
                    alt="Double-height indoor living gallery opening directly onto pool deck and greenery"
                    fill
                    sizes="340px"
                    quality={85}
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="border-l border-[#B7A17A]/45 pl-6">
                <p className="font-serif text-2xl leading-snug text-[#F2F0E9]">
                  “Luxury is the quiet freedom to move from sheltered stone room to open sky
                  without interruption.”
                </p>
                <p className="mt-4 text-sm leading-relaxed font-light text-[#F2F0E9]/75">
                  Every veranda and courtyard is proportioned around real living patterns—creating
                  microclimates of shade, acoustic softness, and tactile calm throughout the day.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="grid grid-cols-2 gap-6 border-t border-[#85877E]/25 pt-6 text-xs uppercase tracking-[0.2em] text-[#85877E]">
                <div>
                  <span className="block text-[#B7A17A]">Outdoor Living</span>
                  <span className="mt-1 block text-[#F2F0E9]/85">Covered Loggias</span>
                </div>
                <div>
                  <span className="block text-[#B7A17A]">Microclimate</span>
                  <span className="mt-1 block text-[#F2F0E9]/85">Passive Shade</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
