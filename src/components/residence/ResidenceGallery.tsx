"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { GalleryMediaItem } from "@/types/residence";
import { cn } from "@/lib/utils";

interface ResidenceGalleryProps {
  items: GalleryMediaItem[];
  title: string;
}

export function ResidenceGallery({ items, title }: ResidenceGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, items.length]);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <>
      <div className="grid gap-6 md:grid-cols-12">
        {items.map((item, index) => {
          const isLead = index === 0;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={cn(
                "group relative text-left focus-visible:outline-offset-4",
                isLead ? "md:col-span-7" : "md:col-span-5",
                items.length > 2 && index === 2 ? "md:col-span-12" : ""
              )}
              aria-label={`Open gallery image: ${item.caption}`}
            >
              <div
                className={cn(
                  "relative w-full overflow-hidden bg-[#20221D]",
                  isLead
                    ? "aspect-[16/10]"
                    : index === 2
                      ? "aspect-[21/9]"
                      : "aspect-[4/3] md:h-full md:min-h-[340px]"
                )}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 60vw"
                  quality={85}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151713]/75 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-90"
                />
                <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center border border-[#F2F0E9]/30 bg-[#151713]/65 text-[#F2F0E9] opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                  <Expand aria-hidden="true" className="h-4 w-4" />
                </div>
                <div className="absolute inset-x-5 bottom-4 flex items-center justify-between gap-4">
                  <p className="text-xs font-light text-[#F2F0E9]/90">{item.caption}</p>
                  <span className="shrink-0 text-[10px] uppercase tracking-[0.2em] text-[#B7A17A]">
                    0{index + 1}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive Lightbox Modal */}
      {activeItem && selectedIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} image viewer`}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#151713]/96 p-5 backdrop-blur-md sm:p-10"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#B7A17A]">
              {title} · {String(selectedIndex + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close image viewer"
              className="flex h-10 w-10 items-center justify-center border border-[#85877E]/40 text-[#F2F0E9] transition-colors hover:border-[#B7A17A] hover:text-[#B7A17A]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative mx-auto my-4 h-[68vh] w-full max-w-6xl">
            <Image
              src={activeItem.src}
              alt={activeItem.alt}
              fill
              sizes="100vw"
              quality={95}
              className="object-contain"
            />
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-[#85877E]/25 pt-4 sm:flex-row">
            <p className="text-sm font-light text-[#F2F0E9]/85">{activeItem.caption}</p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex - 1 + items.length) % items.length)
                }
                aria-label="Previous image"
                className="flex h-10 w-10 items-center justify-center border border-[#85877E]/40 text-[#F2F0E9] transition-colors hover:border-[#B7A17A] hover:text-[#B7A17A]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setSelectedIndex((selectedIndex + 1) % items.length)}
                aria-label="Next image"
                className="flex h-10 w-10 items-center justify-center border border-[#85877E]/40 text-[#F2F0E9] transition-colors hover:border-[#B7A17A] hover:text-[#B7A17A]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
