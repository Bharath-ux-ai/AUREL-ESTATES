"use client";

import { useState } from "react";
import { Wind } from "lucide-react";
import type { FloorPlanAsset } from "@/types/residence";
import { cn } from "@/lib/utils";

interface ConceptualFloorPlanProps {
  slug: string;
  floorPlan: FloorPlanAsset;
}

export function ConceptualFloorPlan({ slug, floorPlan }: ConceptualFloorPlanProps) {
  const [activeLevel, setActiveLevel] = useState(0);
  const [showClimateVectors, setShowClimateVectors] = useState(false);

  if (floorPlan.available && floorPlan.assetUrl) {
    return null;
  }

  return (
    <div className="border border-dashed border-[#85877E]/45 bg-[#151713]/85 p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#85877E]/25 pb-4">
        <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#B7A17A]">
          Conceptual Spatial Schematic (Placeholder — CAD Not Issued)
        </span>

        <div className="flex flex-wrap gap-2">
          {floorPlan.conceptualZones.map((zone, idx) => (
            <button
              key={zone.level}
              type="button"
              onClick={() => setActiveLevel(idx)}
              className={cn(
                "border px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] transition-colors",
                activeLevel === idx
                  ? "border-[#B7A17A] bg-[#B7A17A] text-[#151713]"
                  : "border-[#85877E]/35 text-[#F2F0E9]/80 hover:border-[#B7A17A]"
              )}
            >
              Level 0{idx + 1}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setShowClimateVectors((v) => !v)}
            aria-pressed={showClimateVectors}
            className={cn(
              "inline-flex items-center gap-1.5 border px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] transition-colors",
              showClimateVectors
                ? "border-[#B7A17A] bg-[#20221D] text-[#B7A17A]"
                : "border-[#85877E]/35 text-[#F2F0E9]/80 hover:border-[#B7A17A]"
            )}
          >
            <Wind aria-hidden="true" className="h-3 w-3" />
            <span>Breeze &amp; Sun</span>
          </button>
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-[#F2F0E9]/75">
        {floorPlan.placeholderNote} Diagram below illustrates indicative zoning massing and passive
        Coimbatore breeze orientation only—not architectural construction CAD drawings.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-center">
        <div className="border border-[#85877E]/25 bg-[#20221D]/60 p-5 lg:col-span-6">
          <svg
            viewBox="0 0 360 220"
            className="h-auto w-full text-[#B7A17A]"
            role="img"
            aria-label={`Conceptual architectural zoning diagram for ${slug}`}
          >
            <rect
              x="16"
              y="16"
              width="328"
              height="188"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.3"
              strokeDasharray="4 4"
              strokeWidth="1"
            />
            {slug === "verdant" ? (
              <>
                <rect x="44" y="38" width="272" height="144" fill="none" stroke="currentColor" strokeWidth="1.2" />
                <rect
                  x="120"
                  y="74"
                  width="120"
                  height="72"
                  fill="#B7A17A"
                  fillOpacity={activeLevel === 0 ? "0.14" : "0.06"}
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <text x="180" y="114" textAnchor="middle" fill="#F2F0E9" fontSize="9" letterSpacing="2">
                  WATER COURT
                </text>
                <text x="180" y="59" textAnchor="middle" fill="#B7A17A" fontSize="8" letterSpacing="1.8">
                  GALLERY &amp; SUITES
                </text>
              </>
            ) : slug === "signature" ? (
              <>
                <rect
                  x="38"
                  y="36"
                  width="284"
                  height="76"
                  fill="#B7A17A"
                  fillOpacity={activeLevel === 0 ? "0.1" : "0.2"}
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <rect
                  x="58"
                  y="132"
                  width="244"
                  height="44"
                  fill="#B7A17A"
                  fillOpacity="0.08"
                  stroke="currentColor"
                  strokeDasharray="2 2"
                  strokeWidth="1"
                />
                <text x="180" y="78" textAnchor="middle" fill="#F2F0E9" fontSize="9" letterSpacing="2">
                  {activeLevel === 0 ? "MAIN PAVILION & ATRIUM" : "CANTILEVERED MASTER WING"}
                </text>
                <text x="180" y="158" textAnchor="middle" fill="#B7A17A" fontSize="8" letterSpacing="2">
                  INFINITY MIRROR POOL
                </text>
              </>
            ) : (
              <>
                <path
                  d="M44 38 H292 V98 H152 V176 H44 Z"
                  fill="#B7A17A"
                  fillOpacity={activeLevel === 0 ? "0.1" : "0.18"}
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <rect
                  x="174"
                  y="116"
                  width="136"
                  height="48"
                  fill="#B7A17A"
                  fillOpacity="0.08"
                  stroke="currentColor"
                  strokeDasharray="2 2"
                  strokeWidth="1"
                />
                <text x="155" y="72" textAnchor="middle" fill="#F2F0E9" fontSize="9" letterSpacing="1.8">
                  {activeLevel === 0 ? "LIVING PAVILION & LOGGIA" : "CANTILEVERED CANOPY SUITES"}
                </text>
                <text x="242" y="144" textAnchor="middle" fill="#B7A17A" fontSize="8" letterSpacing="1.8">
                  BASALT LAP POOL
                </text>
              </>
            )}

            {/* Passive Breeze & Solar Shading Vector Overlay */}
            {showClimateVectors ? (
              <g>
                <path
                  d="M24 168 Q 140 128, 326 64"
                  fill="none"
                  stroke="#9fc4c1"
                  strokeWidth="1.4"
                  strokeDasharray="5 4"
                />
                <path
                  d="M24 134 Q 148 96, 326 36"
                  fill="none"
                  stroke="#9fc4c1"
                  strokeWidth="1.2"
                  strokeDasharray="5 4"
                />
                <circle cx="316" cy="176" r="10" fill="none" stroke="#B7A17A" strokeWidth="1" />
                <text x="316" y="179" textAnchor="middle" fill="#B7A17A" fontSize="7">
                  W-SW
                </text>
                <text x="210" y="28" textAnchor="middle" fill="#9fc4c1" fontSize="7.5" letterSpacing="1.6">
                  CROSS-VENTILATION BREEZE AXIS
                </text>
              </g>
            ) : null}

            <text x="26" y="196" fill="#85877E" fontSize="7" letterSpacing="1.5">
              CONCEPTUAL DIAGRAM ONLY — NOT TO SCALE
            </text>
          </svg>
        </div>

        <div className="space-y-4 lg:col-span-6">
          {floorPlan.conceptualZones[activeLevel] ? (
            <div className="border border-[#85877E]/25 bg-[#20221D]/65 p-5">
              <p className="font-serif text-2xl text-[#F2F0E9]">
                {floorPlan.conceptualZones[activeLevel].level}
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#B7A17A]">
                {floorPlan.conceptualZones[activeLevel].areaEstimate}
              </p>
              <ul className="mt-4 space-y-2 text-xs font-light text-[#F2F0E9]/80">
                {floorPlan.conceptualZones[activeLevel].rooms.map((room) => (
                  <li key={room} className="flex items-center gap-2.5">
                    <span aria-hidden="true" className="h-1 w-1 bg-[#B7A17A]" />
                    <span>{room}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
