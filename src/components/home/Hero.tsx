"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Residence } from "@/types/residence";
import { BRAND_IMAGES } from "@/lib/media";
import { formatSqFt } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

interface HeroProps {
  videoSrc: string | null;
  residences: Residence[];
}

export function Hero({ videoSrc, residences }: HeroProps) {
  const [canPlayVideo, setCanPlayVideo] = useState(false);

  useEffect(() => {
    if (!videoSrc) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(min-width: 768px)").matches) {
      setCanPlayVideo(true);
    }
  }, [videoSrc]);

  return (
    <section
      data-nav-theme="dark"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#151713] pt-24"
    >
      {/* Clean GPU-Composited Hero Media (Zero secondary WebGL context overhead during scroll) */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={BRAND_IMAGES.heroPoster}
          alt="Contemporary tropical luxury villa in Coimbatore illuminated at dusk beside a black-basalt infinity pool"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          quality={85}
          className="object-cover object-center"
        />

        {/* Subtle lightweight CSS water reflection sheen over lower infinity pool band */}
        {!canPlayVideo ? (
          <div
            aria-hidden="true"
            className="animate-water-shimmer pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-r from-transparent via-[#B7A17A]/[0.09] to-transparent mix-blend-screen"
          />
        ) : null}

        {canPlayVideo && videoSrc ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={BRAND_IMAGES.heroPoster}
            aria-label="Architectural twilight overview of AUREL ESTATES tropical luxury villa"
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        ) : null}
      </div>

      {/* Cinema Atmospheric Vignettes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151713] via-[#151713]/30 to-[#151713]/65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#151713]/85 via-[#151713]/30 to-transparent"
      />

      <Container className="relative z-10 pb-6 sm:pb-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-4xl">
            <div className="animate-hero-eyebrow mb-4 flex flex-wrap items-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-[#B7A17A] sm:mb-6 sm:text-[11px]">
              <span className="inline-flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-7 bg-[#B7A17A]" />
                <span>Coimbatore, India</span>
              </span>
              <span aria-hidden="true" className="hidden text-[#85877E] sm:inline">
                /
              </span>
              <span className="hidden tracking-[0.22em] text-[#F2F0E9]/65 sm:inline">
                11°01&apos;N · 76°57&apos;E
              </span>
            </div>

            <h1 className="font-serif text-[clamp(2.55rem,8.4vw,8rem)] leading-[0.95] font-normal tracking-[-0.02em] text-[#FFFFFF]">
              <span className="block overflow-hidden pb-1">
                <span className="animate-hero-line-1 block">
                  Architecture
                </span>
              </span>
              <span className="block overflow-hidden pb-1.5">
                <span className="animate-hero-line-2 block text-[#F2F0E9]">
                  That <em className="font-normal italic text-[#B7A17A]">Moves</em> You.
                </span>
              </span>
            </h1>

            <p className="animate-hero-copy mt-4 max-w-lg text-sm leading-relaxed font-light text-[#F2F0E9]/88 sm:mt-6 sm:text-lg">
              A new perspective on extraordinary living.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4">
              <div className="animate-hero-cta">
                <Button href="/residences" variant="primary">
                  Explore Residences
                </Button>
              </div>
              <div className="animate-hero-cta">
                <Button href="/about" variant="ghost-light">
                  Discover Aurel
                </Button>
              </div>
            </div>
          </div>

          <div className="animate-hero-cta hidden items-end justify-end gap-4 pb-2 lg:flex lg:flex-col">
            <p className="text-right text-[10px] uppercase tracking-[0.24em] text-[#F2F0E9]/60">
              Beyond Living. Into Architecture.
              <br />
              Fictional Concept Monograph
            </p>
            <a
              href="#brand-introduction"
              aria-label="Scroll to brand introduction"
              className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-[#F2F0E9]/80 transition-colors hover:text-[#B7A17A]"
            >
              <span>Scroll</span>
              <span className="relative block h-11 w-px overflow-hidden bg-[#F2F0E9]/25">
                <span className="absolute inset-x-0 top-0 h-5 w-full animate-pulse bg-[#B7A17A]" />
              </span>
            </a>
          </div>
        </div>
      </Container>

      <div className="animate-hero-dock relative z-10 border-t border-[#F2F0E9]/15 bg-[#151713]/92">
        <Container>
          <div className="no-scrollbar flex snap-x gap-4 overflow-x-auto sm:grid sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#F2F0E9]/10">
            {residences.map((item, idx) => (
              <Link
                key={item.slug}
                href={`/residences/${item.slug}`}
                className="group flex min-w-[235px] shrink-0 snap-start items-center justify-between gap-3 py-3.5 pr-4 transition-colors duration-200 hover:bg-[#B7A17A]/[0.06] sm:min-w-0 sm:px-5 sm:py-4 sm:first:pl-0 sm:last:pr-0"
              >
                <div className="flex items-center gap-3">
                  <span className="font-serif text-base text-[#B7A17A] sm:text-lg">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-serif text-base text-[#F2F0E9] transition-colors group-hover:text-[#B7A17A] sm:text-lg">
                      {item.name}
                    </p>
                    <p className="text-[9px] uppercase tracking-[0.16em] text-[#85877E] sm:text-[10px]">
                      {item.bedrooms} BR · {formatSqFt(item.builtUpAreaSqFt)}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#85877E] transition-colors group-hover:text-[#B7A17A]"
                />
              </Link>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
