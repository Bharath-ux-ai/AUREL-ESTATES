"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Sparkles } from "lucide-react";
import type { Residence } from "@/types/residence";
import { cn, formatSqFt } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";

interface ArchitecturalBriefStudioProps {
  residences: Residence[];
}

type ScaleChoice = "3br" | "4br" | "5br";
type SpatialAnchor = "courtyard" | "cantilever" | "horizon";
type LightRhythm = "canopy" | "golden" | "twilight";

export function ArchitecturalBriefStudio({ residences }: ArchitecturalBriefStudioProps) {
  const [scale, setScale] = useState<ScaleChoice>("4br");
  const [anchor, setAnchor] = useState<SpatialAnchor>("cantilever");
  const [light, setLight] = useState<LightRhythm>("golden");

  const recommendation = useMemo(() => {
    // Score conceptual alignment across the three demonstration residences
    const scores: Record<string, number> = {
      verdant: 0,
      solara: 0,
      signature: 0,
    };

    if (scale === "3br") scores.verdant += 3;
    if (scale === "4br") scores.solara += 3;
    if (scale === "5br") scores.signature += 3;

    if (anchor === "courtyard") scores.verdant += 2;
    if (anchor === "cantilever") scores.solara += 2;
    if (anchor === "horizon") scores.signature += 2;

    if (light === "canopy") scores.verdant += 1;
    if (light === "golden") scores.solara += 1;
    if (light === "twilight") scores.signature += 1;

    const topSlug = Object.entries(scores).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "solara";
    return residences.find((r) => r.slug === topSlug) ?? residences[0];
  }, [residences, scale, anchor, light]);

  if (!recommendation) return null;

  const briefSummary = `Architectural Brief Match: ${recommendation.name} (${scale.toUpperCase()}, spatial focus: ${anchor}, light preference: ${light}).`;
  const contactHref = `/contact?property=${encodeURIComponent(recommendation.name)}&brief=${encodeURIComponent(briefSummary)}`;

  return (
    <section
      data-nav-theme="dark"
      className="border-y border-[#85877E]/25 bg-[#151713] py-24 text-[#F2F0E9] sm:py-32"
    >
      <Container>
        <Reveal>
          <div className="mb-14 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em] text-[#B7A17A]">
                <Compass aria-hidden="true" className="h-3.5 w-3.5" />
                <span>Interactive Brief Studio (Conceptual Tool)</span>
              </div>
              <h2 className="font-serif text-[clamp(2.2rem,4.5vw,4.1rem)] leading-[1.05] text-[#FFFFFF]">
                Tailor a residence to your{" "}
                <em className="font-normal italic text-[#B7A17A]">spatial rhythm</em>.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed font-light text-[#F2F0E9]/72">
              Select your preferred suite scale, spatial focal point, and lighting character to match
              with our conceptual Coimbatore villa studies.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-10 border border-[#85877E]/25 bg-[#20221D]/55 p-6 sm:p-10 lg:grid-cols-12">
          {/* Interactive Preference Selectors */}
          <div className="space-y-8 lg:col-span-6">
            <div className="space-y-3">
              <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#B7A17A]">
                01 · Suite Scale &amp; Footprint
              </span>
              <div className="grid gap-2.5 sm:grid-cols-3">
                {[
                  { id: "3br" as const, title: "3 Suites", sub: "~3,100 sq ft" },
                  { id: "4br" as const, title: "4 Suites", sub: "~4,200 sq ft" },
                  { id: "5br" as const, title: "5 Suites", sub: "~6,500 sq ft" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setScale(opt.id)}
                    aria-pressed={scale === opt.id}
                    className={cn(
                      "border p-4 text-left transition-all",
                      scale === opt.id
                        ? "border-[#B7A17A] bg-[#B7A17A] text-[#151713]"
                        : "border-[#85877E]/30 bg-[#151713] text-[#F2F0E9] hover:border-[#B7A17A]/70"
                    )}
                  >
                    <span className="block font-serif text-xl">{opt.title}</span>
                    <span
                      className={cn(
                        "mt-1 block text-[10px] uppercase tracking-[0.18em]",
                        scale === opt.id ? "text-[#151713]/80" : "text-[#85877E]"
                      )}
                    >
                      {opt.sub}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#B7A17A]">
                02 · Primary Spatial Anchor
              </span>
              <div className="grid gap-2.5 sm:grid-cols-3">
                {[
                  { id: "courtyard" as const, title: "Water Court", sub: "Inward sanctuary" },
                  { id: "cantilever" as const, title: "Lap Terrace", sub: "Cantilever shade" },
                  { id: "horizon" as const, title: "Mirror Basin", sub: "Flagship scale" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAnchor(opt.id)}
                    aria-pressed={anchor === opt.id}
                    className={cn(
                      "border p-4 text-left transition-all",
                      anchor === opt.id
                        ? "border-[#B7A17A] bg-[#B7A17A] text-[#151713]"
                        : "border-[#85877E]/30 bg-[#151713] text-[#F2F0E9] hover:border-[#B7A17A]/70"
                    )}
                  >
                    <span className="block font-serif text-xl">{opt.title}</span>
                    <span
                      className={cn(
                        "mt-1 block text-[10px] uppercase tracking-[0.18em]",
                        anchor === opt.id ? "text-[#151713]/80" : "text-[#85877E]"
                      )}
                    >
                      {opt.sub}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#B7A17A]">
                03 · Daylight &amp; Evening Atmosphere
              </span>
              <div className="grid gap-2.5 sm:grid-cols-3">
                {[
                  { id: "canopy" as const, title: "Filtered Canopy", sub: "Soft garden shade" },
                  { id: "golden" as const, title: "Golden Veranda", sub: "Warm teak glow" },
                  { id: "twilight" as const, title: "Blue Hour", sub: "Cove & reflection" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLight(opt.id)}
                    aria-pressed={light === opt.id}
                    className={cn(
                      "border p-4 text-left transition-all",
                      light === opt.id
                        ? "border-[#B7A17A] bg-[#B7A17A] text-[#151713]"
                        : "border-[#85877E]/30 bg-[#151713] text-[#F2F0E9] hover:border-[#B7A17A]/70"
                    )}
                  >
                    <span className="block font-serif text-xl">{opt.title}</span>
                    <span
                      className={cn(
                        "mt-1 block text-[10px] uppercase tracking-[0.18em]",
                        light === opt.id ? "text-[#151713]/80" : "text-[#85877E]"
                      )}
                    >
                      {opt.sub}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Dynamic Matched Conceptual Residence Card */}
          <div className="flex flex-col justify-between border border-[#B7A17A]/35 bg-[#151713] p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-2 pb-4">
                <span className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.24em] text-[#B7A17A]">
                  <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Recommended Concept Match</span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#85877E]">
                  Demo Advisory
                </span>
              </div>

              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#20221D]">
                <Image
                  src={recommendation.heroImage.src}
                  alt={recommendation.heroImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  quality={85}
                  className="object-cover transition-all duration-500"
                />
              </div>

              <div className="mt-6">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#B7A17A]">
                  {recommendation.propertyType} · {recommendation.precinct}
                </p>
                <h3 className="mt-2 font-serif text-3xl text-[#FFFFFF] sm:text-4xl">
                  {recommendation.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed font-light text-[#F2F0E9]/78">
                  {recommendation.introduction}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-4 border-y border-[#85877E]/25 py-4 text-xs">
                <div>
                  <span className="block text-[9px] uppercase tracking-[0.2em] text-[#85877E]">
                    Bedrooms
                  </span>
                  <span className="mt-1 block font-serif text-xl text-[#B7A17A]">
                    {recommendation.bedrooms} Suites
                  </span>
                </div>
                <div>
                  <span className="block text-[9px] uppercase tracking-[0.2em] text-[#85877E]">
                    Built-up
                  </span>
                  <span className="mt-1 block font-serif text-xl text-[#F2F0E9]">
                    {formatSqFt(recommendation.builtUpAreaSqFt)}
                  </span>
                </div>
                <div>
                  <span className="block text-[9px] uppercase tracking-[0.2em] text-[#85877E]">
                    Plot
                  </span>
                  <span className="mt-1 block font-serif text-xl text-[#F2F0E9]">
                    {formatSqFt(recommendation.plotAreaSqFt)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <Link
                href={`/residences/${recommendation.slug}`}
                className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F2F0E9] transition-colors hover:text-[#B7A17A]"
              >
                <span>Open Full Dossier</span>
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>

              <Link
                href={contactHref}
                className="inline-flex items-center gap-2.5 border border-[#B7A17A] bg-[#B7A17A] px-5 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#151713] transition-colors hover:bg-[#c5b08b]"
              >
                <span>Carry Brief to Consultation</span>
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
