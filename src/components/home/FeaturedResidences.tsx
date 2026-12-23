import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Residence } from "@/types/residence";
import { formatSqFt } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface FeaturedResidencesProps {
  residences: Residence[];
}

export function FeaturedResidences({ residences }: FeaturedResidencesProps) {
  const [first, second, third] = residences;

  return (
    <section
      data-nav-theme="dark"
      className="bg-[#151713] py-20 text-[#F2F0E9] sm:py-32 lg:py-40"
    >
      <Container>
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Curated Portfolio"
            title="Exceptional spaces. Extraordinary living."
            description="Three architectural villa concepts composed for Coimbatore’s climate and natural foliage. Each spread below links to a full spatial dossier (fictional demonstration concepts)."
            action={
              <Button href="/residences" variant="outline">
                View All Residences
              </Button>
            }
          />
        </Reveal>

        <div className="mt-14 space-y-20 lg:mt-24 lg:space-y-32">
          {/* Spread 01 */}
          {first ? (
            <Reveal>
              <article className="group grid items-center gap-6 lg:grid-cols-12 lg:gap-0">
                <div className="lg:col-span-8">
                  <Link
                    href={`/residences/${first.slug}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden bg-[#20221D]"
                  >
                    <Image
                      src={first.heroImage.src}
                      alt={first.heroImage.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 68vw"
                      quality={85}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151713]/75 via-transparent to-transparent"
                    />
                    <span className="absolute top-4 left-4 border border-[#F2F0E9]/30 bg-[#151713]/88 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#F2F0E9] sm:top-6 sm:left-6">
                      01 · {first.availabilityStatus}
                    </span>
                  </Link>
                </div>

                <div className="relative z-10 border border-[#85877E]/25 bg-[#20221D] p-6 sm:p-10 lg:col-span-5 lg:-ml-20">
                  <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.22em] text-[#B7A17A]">
                    <span>{first.propertyType}</span>
                    <span>{first.location}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-3xl leading-tight text-[#FFFFFF] sm:mt-4 sm:text-5xl">
                    <Link
                      href={`/residences/${first.slug}`}
                      className="transition-colors hover:text-[#B7A17A]"
                    >
                      {first.name}
                    </Link>
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed font-light text-[#F2F0E9]/78 sm:mt-4">
                    {first.introduction}
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-3 border-y border-[#85877E]/20 py-4 text-xs sm:mt-7 sm:gap-4">
                    <div>
                      <span className="block text-[9px] uppercase tracking-[0.2em] text-[#85877E]">
                        Suites
                      </span>
                      <span className="mt-1 block font-serif text-lg text-[#B7A17A] sm:text-xl">
                        {first.bedrooms} BR
                      </span>
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase tracking-[0.2em] text-[#85877E]">
                        Built-up
                      </span>
                      <span className="mt-1 block font-serif text-lg text-[#F2F0E9] sm:text-xl">
                        {formatSqFt(first.builtUpAreaSqFt)}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase tracking-[0.2em] text-[#85877E]">
                        Plot
                      </span>
                      <span className="mt-1 block font-serif text-lg text-[#F2F0E9] sm:text-xl">
                        {formatSqFt(first.plotAreaSqFt)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between sm:mt-7">
                    <Link
                      href={`/residences/${first.slug}`}
                      className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#B7A17A] transition-colors hover:text-[#FFFFFF]"
                    >
                      <span>Explore Project</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
                      />
                    </Link>

                    {first.interiorGallery[0] ? (
                      <div className="relative hidden h-14 w-20 overflow-hidden border border-[#85877E]/30 sm:block">
                        <Image
                          src={first.interiorGallery[0].src}
                          alt={first.interiorGallery[0].alt}
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      </div>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ) : null}

          {/* Spread 02 */}
          {second ? (
            <Reveal>
              <article className="group grid items-center gap-6 lg:grid-cols-12 lg:gap-0">
                <div className="order-2 relative z-10 border border-[#85877E]/25 bg-[#20221D] p-6 sm:p-10 lg:order-1 lg:col-span-5 lg:-mr-20">
                  <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.22em] text-[#B7A17A]">
                    <span>{second.propertyType}</span>
                    <span>{second.location}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-3xl leading-tight text-[#FFFFFF] sm:mt-4 sm:text-5xl">
                    <Link
                      href={`/residences/${second.slug}`}
                      className="transition-colors hover:text-[#B7A17A]"
                    >
                      {second.name}
                    </Link>
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed font-light text-[#F2F0E9]/78 sm:mt-4">
                    {second.introduction}
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-3 border-y border-[#85877E]/20 py-4 text-xs sm:mt-7 sm:gap-4">
                    <div>
                      <span className="block text-[9px] uppercase tracking-[0.2em] text-[#85877E]">
                        Suites
                      </span>
                      <span className="mt-1 block font-serif text-lg text-[#B7A17A] sm:text-xl">
                        {second.bedrooms} BR
                      </span>
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase tracking-[0.2em] text-[#85877E]">
                        Built-up
                      </span>
                      <span className="mt-1 block font-serif text-lg text-[#F2F0E9] sm:text-xl">
                        {formatSqFt(second.builtUpAreaSqFt)}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase tracking-[0.2em] text-[#85877E]">
                        Plot
                      </span>
                      <span className="mt-1 block font-serif text-lg text-[#F2F0E9] sm:text-xl">
                        {formatSqFt(second.plotAreaSqFt)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between sm:mt-7">
                    <Link
                      href={`/residences/${second.slug}`}
                      className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#B7A17A] transition-colors hover:text-[#FFFFFF]"
                    >
                      <span>Explore Project</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
                      />
                    </Link>

                    {second.architectureGallery[1] ? (
                      <div className="relative hidden h-14 w-20 overflow-hidden border border-[#85877E]/30 sm:block">
                        <Image
                          src={second.architectureGallery[1].src}
                          alt={second.architectureGallery[1].alt}
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="order-1 lg:order-2 lg:col-span-8">
                  <Link
                    href={`/residences/${second.slug}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden bg-[#20221D]"
                  >
                    <Image
                      src={second.heroImage.src}
                      alt={second.heroImage.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 68vw"
                      quality={85}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151713]/75 via-transparent to-transparent"
                    />
                    <span className="absolute top-4 right-4 border border-[#F2F0E9]/30 bg-[#151713]/88 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#F2F0E9] sm:top-6 sm:right-6">
                      02 · {second.availabilityStatus}
                    </span>
                  </Link>
                </div>
              </article>
            </Reveal>
          ) : null}

          {/* Spread 03 */}
          {third ? (
            <Reveal>
              <article className="group border border-[#85877E]/25 bg-[#20221D]/60">
                <Link
                  href={`/residences/${third.slug}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden bg-[#151713] sm:aspect-[16/9] lg:aspect-[21/9]"
                >
                  <Image
                    src={third.heroImage.src}
                    alt={third.heroImage.alt}
                    fill
                    sizes="100vw"
                    quality={85}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151713] via-[#151713]/25 to-transparent"
                  />
                  <span className="absolute top-4 left-4 border border-[#B7A17A]/60 bg-[#151713]/90 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#B7A17A] sm:top-6 sm:left-6 sm:px-4 sm:py-1.5">
                    03 · Flagship · {third.availabilityStatus}
                  </span>
                </Link>

                <div className="grid items-end gap-6 p-6 sm:p-10 lg:grid-cols-12 lg:gap-8">
                  <div className="lg:col-span-6">
                    <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#B7A17A]">
                      <span>{third.propertyType}</span>
                      <span aria-hidden="true" className="text-[#85877E]">
                        ·
                      </span>
                      <span>{third.location}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-3xl text-[#FFFFFF] sm:mt-3 sm:text-5xl">
                      <Link
                        href={`/residences/${third.slug}`}
                        className="transition-colors hover:text-[#B7A17A]"
                      >
                        {third.name}
                      </Link>
                    </h3>
                    <p className="mt-2.5 max-w-xl text-sm leading-relaxed font-light text-[#F2F0E9]/78 sm:mt-3">
                      {third.introduction}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-3 border-y border-[#85877E]/20 py-4 lg:col-span-4 lg:border-y-0 lg:border-l lg:pl-8">
                    <div>
                      <span className="block text-[9px] uppercase tracking-[0.2em] text-[#85877E]">
                        Suites
                      </span>
                      <span className="mt-1 block font-serif text-xl text-[#B7A17A] sm:text-2xl">
                        {third.bedrooms} BR
                      </span>
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase tracking-[0.2em] text-[#85877E]">
                        Built-up
                      </span>
                      <span className="mt-1 block font-serif text-xl text-[#F2F0E9] sm:text-2xl">
                        {formatSqFt(third.builtUpAreaSqFt)}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase tracking-[0.2em] text-[#85877E]">
                        Plot
                      </span>
                      <span className="mt-1 block font-serif text-xl text-[#F2F0E9] sm:text-2xl">
                        {formatSqFt(third.plotAreaSqFt)}
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-2 lg:flex lg:justify-end">
                    <Link
                      href={`/residences/${third.slug}`}
                      className="inline-flex items-center gap-2.5 border border-[#B7A17A] px-5 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#B7A17A] transition-all hover:bg-[#B7A17A] hover:text-[#151713]"
                    >
                      <span>Explore</span>
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
