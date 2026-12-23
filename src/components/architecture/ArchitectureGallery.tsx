"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { BRAND_IMAGES } from "@/lib/media";
import { cn } from "@/lib/utils";

type GalleryCategory = "All" | "Exteriors" | "Interiors" | "Courtyards" | "Materials & Light";

interface ArchitectureStudyItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  aspect: "wide" | "landscape" | "portrait";
}

const GALLERY_STUDIES: ArchitectureStudyItem[] = [
  {
    id: "arch-01",
    src: BRAND_IMAGES.heroPoster,
    alt: "Twilight elevation of twin-level contemporary tropical villa and infinity pool",
    title: "Dusk Massing & Reflection Basin",
    category: "Exteriors",
    aspect: "wide",
  },
  {
    id: "arch-02",
    src: BRAND_IMAGES.residences.solaraExterior,
    alt: "Cantilevered pale limestone and teak roof slabs above lap pool in afternoon sun",
    title: "Cantilevered Eaves & Solar Shade",
    category: "Exteriors",
    aspect: "landscape",
  },
  {
    id: "arch-03",
    src: BRAND_IMAGES.showcase[2],
    alt: "Cantilevered twilight living pavilion reflecting across still black basalt water",
    title: "Infinity Edge Pavilion",
    category: "Exteriors",
    aspect: "wide",
  },
  {
    id: "arch-04",
    src: BRAND_IMAGES.showcase[1],
    alt: "Dressed stone colonnade flanking fern and travertine arrival court",
    title: "Arrival Stone Colonnade",
    category: "Courtyards",
    aspect: "wide",
  },
  {
    id: "arch-05",
    src: BRAND_IMAGES.philosophy.nature,
    alt: "Sunken tropical courtyard garden with frangipani tree and water stepping slabs",
    title: "Sunken Frangipani Water Court",
    category: "Courtyards",
    aspect: "portrait",
  },
  {
    id: "arch-06",
    src: BRAND_IMAGES.residences.solaraLiving,
    alt: "Double-height travertine living gallery opening onto pool deck",
    title: "Double-Height Living Gallery",
    category: "Interiors",
    aspect: "landscape",
  },
  {
    id: "arch-07",
    src: BRAND_IMAGES.showcase[3],
    alt: "Twilight living pavilion with retracted dark bronze glazing",
    title: "Retractable Horizon Threshold",
    category: "Interiors",
    aspect: "wide",
  },
  {
    id: "arch-08",
    src: BRAND_IMAGES.philosophy.materials,
    alt: "Close-up of honed limestone, brushed bronze reveal, and fluted Burmese teak",
    title: "Stone, Bronze & Fluted Teak",
    category: "Materials & Light",
    aspect: "portrait",
  },
  {
    id: "arch-09",
    src: BRAND_IMAGES.philosophy.light,
    alt: "Louvered zenithal corridor filtering daylight patterns across stone floor",
    title: "Zenithal Louver Daylight Study",
    category: "Materials & Light",
    aspect: "portrait",
  },
];

const CATEGORIES: GalleryCategory[] = [
  "All",
  "Exteriors",
  "Interiors",
  "Courtyards",
  "Materials & Light",
];

export function ArchitectureGallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (activeCategory === "All") return GALLERY_STUDIES;
    return GALLERY_STUDIES.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((i) => (i === null ? null : (i + 1) % visibleItems.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((i) =>
          i === null ? null : (i - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, visibleItems.length]);

  const activeLightboxItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap gap-2 border-b border-[#85877E]/25 pb-6">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => {
              setActiveCategory(category);
              setLightboxIndex(null);
            }}
            className={cn(
              "border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors",
              activeCategory === category
                ? "border-[#B7A17A] bg-[#B7A17A] text-[#151713]"
                : "border-[#85877E]/30 text-[#F2F0E9]/80 hover:border-[#B7A17A] hover:text-[#B7A17A]"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className="group relative text-left focus-visible:outline-offset-4"
            aria-label={`View architectural plate: ${item.title}`}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#20221D]">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                quality={85}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151713]/80 via-transparent to-transparent"
              />
              <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center border border-[#F2F0E9]/30 bg-[#151713]/65 text-[#F2F0E9] opacity-0 transition-opacity group-hover:opacity-100">
                <Expand aria-hidden="true" className="h-4 w-4" />
              </div>
              <div className="absolute inset-x-5 bottom-4">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#B7A17A]">
                  {item.category}
                </span>
                <p className="mt-1 font-serif text-xl text-[#F2F0E9]">{item.title}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {activeLightboxItem && lightboxIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Architecture gallery viewer"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#151713]/96 p-6 backdrop-blur-md sm:p-10"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#B7A17A]">
              {activeLightboxItem.category} · {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
              {String(visibleItems.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery viewer"
              className="flex h-10 w-10 items-center justify-center border border-[#85877E]/40 text-[#F2F0E9] hover:border-[#B7A17A] hover:text-[#B7A17A]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative mx-auto my-4 h-[68vh] w-full max-w-6xl">
            <Image
              src={activeLightboxItem.src}
              alt={activeLightboxItem.alt}
              fill
              sizes="100vw"
              quality={95}
              className="object-contain"
            />
          </div>

          <div className="flex items-center justify-between border-t border-[#85877E]/25 pt-4">
            <p className="font-serif text-2xl text-[#F2F0E9]">{activeLightboxItem.title}</p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                  )
                }
                aria-label="Previous image"
                className="flex h-10 w-10 items-center justify-center border border-[#85877E]/40 text-[#F2F0E9] hover:border-[#B7A17A]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleItems.length)}
                aria-label="Next image"
                className="flex h-10 w-10 items-center justify-center border border-[#85877E]/40 text-[#F2F0E9] hover:border-[#B7A17A]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
