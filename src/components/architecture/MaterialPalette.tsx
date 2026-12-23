"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const MATERIALS = [
  {
    id: "travertine",
    code: "01",
    name: "Honed Travertine",
    swatch: "#D6CFC0",
    origin: "Mineral Sedimentary Stone",
    role: "Main Pavilion Flooring & Cantilever Fascia",
    performance: "Low thermal conductivity keeps barefoot terraces cool across peak Coimbatore afternoons.",
    detail: "Laid in oversized matte-honed slabs with 2mm hairline bronze expansion reveals.",
  },
  {
    id: "basalt",
    code: "02",
    name: "Split Black Basalt",
    swatch: "#1D1F1B",
    origin: "Volcanic Quarry Masonry",
    role: "Infinity Pool Basins & Garden Stepping Slabs",
    performance: "High density and dark mineral tone turn shallow water courts into quiet architectural mirrors.",
    detail: "Chisel-dressed along arrival plinths for wet-monsoon slip resistance.",
  },
  {
    id: "teak",
    code: "03",
    name: "Seasoned Burmese Teak",
    swatch: "#7C4E2C",
    origin: "Architectural Hardwood",
    role: "Cantilevered Soffits, Louvers & Acoustic Joinery",
    performance: "Natural oleoresins resist humid tropical monsoon cycles while absorbing indoor echo.",
    detail: "Milled in narrow vertical flutes across double-height ceilings and primary suite headboards.",
  },
  {
    id: "bronze",
    code: "04",
    name: "Patinated Architectural Bronze",
    swatch: "#4C4032",
    origin: "Hand-Finished Alloy",
    role: "Slimline Glazing Mullions & Pivot Entry Doors",
    performance: "Develops a deep espresso oxidation patina over time with zero synthetic paint peeling.",
    detail: "Machined into crisp 28mm sightline window frames to preserve uninterrupted garden views.",
  },
];

export function MaterialPalette() {
  const [selectedId, setSelectedId] = useState(MATERIALS[0].id);
  const active = MATERIALS.find((m) => m.id === selectedId) ?? MATERIALS[0];

  return (
    <div className="grid gap-8 border border-[#85877E]/25 bg-[#20221D]/55 p-6 sm:p-10 lg:grid-cols-12">
      <div className="space-y-3 lg:col-span-5">
        <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#B7A17A]">
          Tactile Material Specification
        </span>
        <h3 className="font-serif text-3xl text-[#F2F0E9]">Explore the Material Palette</h3>
        <div className="mt-6 flex flex-col divide-y divide-[#85877E]/20 border-y border-[#85877E]/20">
          {MATERIALS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={cn(
                "flex items-center justify-between py-4 text-left transition-colors",
                item.id === active.id ? "text-[#B7A17A]" : "text-[#F2F0E9]/80 hover:text-[#F2F0E9]"
              )}
            >
              <span className="flex items-center gap-4">
                <span className="text-xs uppercase tracking-[0.2em] text-[#85877E]">
                  {item.code}
                </span>
                <span className="font-serif text-2xl">{item.name}</span>
              </span>
              <span
                aria-hidden="true"
                style={{ backgroundColor: item.swatch }}
                className="h-5 w-5 border border-[#F2F0E9]/25"
              />
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-between border border-[#85877E]/25 bg-[#151713] p-6 sm:p-8 lg:col-span-7">
        <div className="flex items-center justify-between border-b border-[#85877E]/20 pb-5">
          <div>
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#B7A17A]">
              Material Study {active.code} · {active.origin}
            </span>
            <h4 className="mt-2 font-serif text-3xl text-[#FFFFFF]">{active.name}</h4>
          </div>
          <span
            aria-hidden="true"
            style={{ backgroundColor: active.swatch }}
            className="h-14 w-14 border border-[#F2F0E9]/25"
          />
        </div>

        <div className="my-6 grid gap-6 sm:grid-cols-2">
          <div>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#85877E]">
              Architectural Application
            </span>
            <p className="mt-2 text-sm leading-relaxed font-light text-[#F2F0E9]/85">
              {active.role}
            </p>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#85877E]">
              Climate &amp; Craft Behavior
            </span>
            <p className="mt-2 text-sm leading-relaxed font-light text-[#F2F0E9]/85">
              {active.performance}
            </p>
          </div>
        </div>

        <p className="border-t border-[#85877E]/20 pt-4 text-xs font-light text-[#B7A17A]">
          Detailing Note: {active.detail}
        </p>
      </div>
    </div>
  );
}
