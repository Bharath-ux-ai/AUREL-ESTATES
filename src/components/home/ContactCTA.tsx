import Image from "next/image";
import { BRAND_IMAGES } from "@/lib/media";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";

interface ContactCTAProps {
  backgroundSrc?: string;
}

export function ContactCTA({ backgroundSrc = BRAND_IMAGES.showcase[2] }: ContactCTAProps) {
  return (
    <section
      data-nav-theme="dark"
      className="relative overflow-hidden bg-[#151713] py-28 text-[#F2F0E9] sm:py-36 lg:py-44"
    >
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={backgroundSrc}
          alt="Twilight reflection across infinity pool toward architectural luxury pavilion"
          fill
          sizes="100vw"
          quality={85}
          className="object-cover opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#151713]/85 via-[#151713]/65 to-[#151713]/95"
        />
      </div>

      <Container className="relative z-10 text-center">
        <Reveal>
          <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B7A17A]">
            08 · Private Consultation
          </span>
          <h2 className="mx-auto mt-5 max-w-3xl font-serif text-[clamp(2.5rem,5.5vw,4.9rem)] leading-[1.05] text-[#FFFFFF]">
            Your next chapter begins here.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed font-light text-[#F2F0E9]/82">
            Discover a residence designed around the way you want to live.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button href="/residences" variant="primary">
              Explore Residences
            </Button>
            <Button href="/contact" variant="outline">
              Schedule a Consultation
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
