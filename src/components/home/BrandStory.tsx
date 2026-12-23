import Image from "next/image";
import { BRAND_IMAGES } from "@/lib/media";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";

export function BrandStory() {
  return (
    <section
      id="brand-introduction"
      data-nav-theme="light"
      className="relative overflow-hidden bg-[#F2F0E9] py-24 text-[#151713] sm:py-36 lg:py-44"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-14 right-[6vw] font-serif text-[12rem] leading-none text-[#151713]/[0.035] select-none sm:text-[18rem]"
      >
        02
      </span>

      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="mb-5 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em] text-[#151713]/65">
                <span className="text-[#B7A17A]">02</span>
                <span aria-hidden="true" className="h-px w-8 bg-[#151713]/25" />
                <span>Studio Perspective</span>
              </div>

              <h2 className="font-serif text-[clamp(2.4rem,4.9vw,4.6rem)] leading-[1.03] font-normal text-[#151713]">
                Spaces shaped by <em className="font-normal italic text-[#8a6f45]">nature</em>.
                <br />
                Designed for <em className="font-normal italic">life</em>.
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-8 space-y-5 text-[15px] leading-[1.88] font-light text-[#151713]/80 sm:text-base">
                <p>
                  Rooted conceptually in Coimbatore, Tamil Nadu, AUREL ESTATES approaches
                  residential architecture as an unhurried dialogue between tropical climate, natural
                  stone, and measured proportion.
                </p>
                <p>
                  Every residence prioritizes deep protective overhangs, cross-ventilated gallery
                  spines, and quiet courtyard reflections—yielding homes that feel restorative from
                  first morning light through blue-hour twilight.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-10 grid grid-cols-2 gap-6 border-y border-[#151713]/15 py-6 text-xs">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#85877E]">
                    Orientation
                  </span>
                  <span className="mt-1 block font-serif text-xl text-[#151713]">
                    Passive Solar Shading
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#85877E]">
                    Palette
                  </span>
                  <span className="mt-1 block font-serif text-xl text-[#151713]">
                    Travertine &amp; Teak
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-9">
                <Button href="/about" variant="ghost-dark">
                  Discover Our Ethos
                </Button>
              </div>
            </Reveal>
          </div>

          <div className="relative lg:col-span-7 lg:pl-10">
            <Reveal>
              <figure className="relative">
                <div className="relative aspect-[4/4.8] w-full overflow-hidden bg-[#20221D]">
                  <Image
                    src={BRAND_IMAGES.lifestyle.courtyard}
                    alt="Open-air stone and teak courtyard dining pavilion illuminated softly at dusk"
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    quality={85}
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#85877E]">
                  <span>Plate 01 — Courtyard Dining Veranda</span>
                  <span>Coimbatore Concept</span>
                </figcaption>
              </figure>
            </Reveal>

            <div className="mt-6 hidden border border-[#F2F0E9] bg-[#151713] p-2 shadow-2xl md:block lg:absolute lg:-bottom-10 lg:-left-6 lg:mt-0 lg:w-56">
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src={BRAND_IMAGES.philosophy.materials}
                  alt="Tactile detail of dressed limestone and fluted Burmese teak joinery"
                  fill
                  sizes="240px"
                  quality={85}
                  className="object-cover"
                />
              </div>
              <p className="px-2 pt-2.5 pb-1 text-[10px] uppercase tracking-[0.2em] text-[#B7A17A]">
                Material Junction 01
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
