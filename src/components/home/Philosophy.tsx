import Image from "next/image";
import { BRAND_IMAGES } from "@/lib/media";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PHILOSOPHY_PILLARS = [
  {
    number: "01",
    roman: "I",
    title: "Materials",
    tag: "Stone · Timber · Bronze",
    description:
      "Natural limestone, seasoned Burmese teak, brushed bronze, and honed mineral plaster chosen to deepen in character over decades.",
    image: BRAND_IMAGES.philosophy.materials,
    alt: "Close-up junction of honed limestone, brushed bronze architectural reveal, and fluted teak timber",
    offsetClass: "lg:mt-0",
  },
  {
    number: "02",
    roman: "II",
    title: "Light",
    tag: "Louvers · Zenithal Daylight",
    description:
      "Spaces shaped by shifting daylight, overhead timber louvers, and thoughtful twilight illumination across calm planes.",
    image: BRAND_IMAGES.philosophy.light,
    alt: "Tall architectural corridor with overhead timber louvers filtering afternoon sun across travertine floors",
    offsetClass: "lg:mt-16",
  },
  {
    number: "03",
    roman: "III",
    title: "Nature",
    tag: "Water Courts · Native Canopy",
    description:
      "Architecture that embraces mature trees, sunken courtyard basins, and seasonal monsoon breezes rather than sealing itself away.",
    image: BRAND_IMAGES.philosophy.nature,
    alt: "Sunken tropical courtyard with sculptural frangipani tree, moss, and basalt stepping stones over water",
    offsetClass: "lg:mt-32",
  },
];

const SIGNATURE_SWATCHES = [
  {
    name: "Honed Travertine",
    tone: "#D6CFC0",
    detail: "Thermal mass stone flooring cool underfoot across warm afternoons",
  },
  {
    name: "Split Black Basalt",
    tone: "#20221D",
    detail: "Water-court & infinity pool masonry offering mirror-like twilight reflection",
  },
  {
    name: "Burmese Teak",
    tone: "#7C4E2C",
    detail: "Acoustic fluted soffits & deep louvers weathering to warm silver-amber",
  },
  {
    name: "Patinated Bronze",
    tone: "#524637",
    detail: "Custom slimline glazing mullions & monumental pivot door hardware",
  },
];

export function Philosophy() {
  return (
    <section
      data-nav-theme="light"
      className="bg-[#F2F0E9] py-24 text-[#151713] sm:py-36 lg:py-44"
    >
      <Container>
        <Reveal>
          <SectionHeading
            index="05"
            eyebrow="Architectural Philosophy"
            title="Designed with intention."
            description="Every junction, roof overhang, and garden axis answers a quiet architectural purpose."
            tone="light"
          />
        </Reveal>

        <div className="mt-16 grid gap-12 md:grid-cols-3 lg:mt-20 lg:gap-12">
          {PHILOSOPHY_PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.title} delay={idx * 0.12} className={pillar.offsetClass}>
              <article className="group relative flex flex-col">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 right-2 font-serif text-7xl text-[#151713]/[0.07] select-none"
                >
                  {pillar.roman}
                </span>

                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#20221D]">
                  <Image
                    src={pillar.image}
                    alt={pillar.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    quality={85}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>

                <div className="mt-6 border-t border-[#151713]/20 pt-5">
                  <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.22em]">
                    <span className="text-[#B7A17A]">
                      {pillar.number} — {pillar.title}
                    </span>
                    <span className="text-[#85877E]">{pillar.tag}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-3xl text-[#151713]">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed font-light text-[#151713]/78">
                    {pillar.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Material Palette Specification Strip */}
        <Reveal delay={0.1}>
          <div className="mt-20 border-t border-[#151713]/15 pt-12 lg:mt-24">
            <p className="mb-8 text-[11px] font-medium uppercase tracking-[0.24em] text-[#85877E]">
              Core Material Specification Palette
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SIGNATURE_SWATCHES.map((swatch) => (
                <div
                  key={swatch.name}
                  className="flex items-start gap-4 border border-[#151713]/12 bg-white/40 p-5"
                >
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: swatch.tone }}
                    className="mt-0.5 h-10 w-10 shrink-0 border border-[#151713]/20"
                  />
                  <div>
                    <p className="font-serif text-xl text-[#151713]">{swatch.name}</p>
                    <p className="mt-1 text-xs leading-relaxed font-light text-[#151713]/72">
                      {swatch.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
