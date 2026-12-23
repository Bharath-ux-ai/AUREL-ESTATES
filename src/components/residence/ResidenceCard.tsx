import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Residence } from "@/types/residence";
import { cn, formatSqFt } from "@/lib/utils";

interface ResidenceCardProps {
  residence: Residence;
  index?: number;
  variant?: "editorial" | "catalog";
}

export function ResidenceCard({
  residence,
  index = 0,
  variant = "editorial",
}: ResidenceCardProps) {
  return (
    <article className="group flex flex-col border-b border-[#85877E]/25 pb-8 transition-colors duration-500 hover:border-[#B7A17A]/60">
      <Link
        href={`/residences/${residence.slug}`}
        className="block focus-visible:outline-offset-4"
      >
        <div
          className={cn(
            "relative w-full overflow-hidden bg-[#20221D]",
            variant === "editorial" ? "aspect-[4/4.6]" : "aspect-[4/3]"
          )}
        >
          <Image
            src={residence.heroImage.src}
            alt={residence.heroImage.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            quality={85}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151713]/70 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-60"
          />

          <div className="absolute inset-x-5 top-5 flex items-center justify-between">
            <span className="border border-[#F2F0E9]/25 bg-[#151713]/65 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#F2F0E9] backdrop-blur-sm">
              {residence.availabilityStatus}
            </span>
            <span className="font-serif text-lg text-[#F2F0E9]/70">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <div className="absolute inset-x-5 bottom-5 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#F2F0E9]/90">
            <span>{residence.location}</span>
            <span>{formatSqFt(residence.builtUpAreaSqFt)}</span>
          </div>
        </div>

        <div className="mt-6 flex flex-1 flex-col justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.2em] text-[#B7A17A]">
              <span>{residence.propertyType}</span>
              <span aria-hidden="true" className="text-[#85877E]">
                ·
              </span>
              <span>{residence.bedrooms} Bedrooms</span>
            </div>

            <h3 className="mt-2 font-serif text-3xl text-[#F2F0E9] transition-colors duration-300 group-hover:text-[#B7A17A]">
              {residence.name}
            </h3>

            <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed font-light text-[#F2F0E9]/72">
              {variant === "catalog" ? residence.introduction : residence.concept}
            </p>
          </div>

          <div className="mt-2 flex items-center justify-between pt-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#B7A17A]">
            <span>Explore Project</span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
            />
          </div>
        </div>
      </Link>
    </article>
  );
}
