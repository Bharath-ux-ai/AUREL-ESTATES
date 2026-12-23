"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Box,
  Eye,
  Images,
  Layers,
  Minus,
  Orbit,
  Pause,
  Play,
  Plus,
  Sun,
} from "lucide-react";
import { BRAND_IMAGES } from "@/lib/media";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import {
  CAMERA_PRESETS,
  type CameraPresetId,
  type WalkState,
} from "@/lib/pavilionConfig";

const PavilionCanvas = dynamic(() => import("@/components/home/PavilionCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#151713] text-xs uppercase tracking-[0.24em] text-[#B7A17A]">
      Initializing 3D Architectural Engine...
    </div>
  ),
});

interface ShowcaseChapter {
  id: string;
  index: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
}

const SHOWCASE_CHAPTERS: ShowcaseChapter[] = [
  {
    id: "aerial",
    index: "01",
    title: "Site Integration",
    caption:
      "Elevated dusk perspective revealing interlocking stone volumes tucked beneath mature hillside foliage.",
    src: BRAND_IMAGES.showcase[0],
    alt: "Aerial three-quarter dusk view of tropical luxury villa compound amidst misty greenery",
  },
  {
    id: "colonnade",
    index: "02",
    title: "Quiet Arrival",
    caption:
      "A rhythmic colonnade of natural grey stone guides arrival across floating travertine slabs and lush ferns.",
    src: BRAND_IMAGES.showcase[1],
    alt: "Shaded grey stone colonnade and tropical fern courtyard entrance at twilight",
  },
  {
    id: "water",
    index: "03",
    title: "Weightless Cantilever",
    caption:
      "Deep Burmese teak soffits and glass living bays reflect across calm dark basalt infinity water.",
    src: BRAND_IMAGES.showcase[2],
    alt: "Low angle across black basalt infinity pool toward cantilevered twilight glass pavilion",
  },
  {
    id: "threshold",
    index: "04",
    title: "Inside → Twilight Pool",
    caption:
      "Looking outward from inside the double-height living hall as dark-bronze glazing retracts toward the pool.",
    src: BRAND_IMAGES.showcase[3],
    alt: "Double-height living room opening seamlessly onto twilight terrace pool and palms",
  },
  {
    id: "living-out",
    index: "05",
    title: "Living Hall → Garden",
    caption:
      "Sunlight across travertine stone looking from inside the main lounge straight out to palms and lap pool.",
    src: BRAND_IMAGES.residences.solaraLiving,
    alt: "Inside luxury villa living room looking outward through floor-to-ceiling open sliders toward pool and palms",
  },
  {
    id: "suite-out",
    index: "06",
    title: "Suite → Canopy Terrace",
    caption:
      "Inside the fluted teak primary suite looking outward across sliding glass toward the leafy balcony.",
    src: BRAND_IMAGES.residences.solaraBedroom,
    alt: "Inside primary villa suite looking out onto tropical balcony foliage",
  },
];

const PRESET_ORDER: CameraPresetId[] = [
  "overall",
  "living_out",
  "suite_out",
  "terrace",
  "colonnade",
  "cantilever",
  "dining",
  "topdown",
];

function formatSunClock(hourFloat: number): string {
  const h = Math.floor(hourFloat);
  const m = Math.round((hourFloat - h) * 60);
  const hh = String(h).padStart(2, "0");
  const mm = String(m === 60 ? 0 : m).padStart(2, "0");
  return `${hh}:${mm}`;
}

export function CinematicShowcase() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const walkStateRef = useRef<WalkState>({
    forward: false,
    backward: false,
    left: false,
    right: false,
    zoomIn: false,
    zoomOut: false,
  });

  const [mode, setMode] = useState<"sequence" | "model">("model");
  const [activeIndex, setActiveIndex] = useState(0);
  const [cameraPreset, setCameraPreset] = useState<CameraPresetId>("overall");
  const [sunHour, setSunHour] = useState(17.5);
  const [explodeAmount, setExplodeAmount] = useState(0);
  const [idleOrbit, setIdleOrbit] = useState(false);
  const [guidedTour, setGuidedTour] = useState(false);
  const [showPins, setShowPins] = useState(true);
  const [stageFocused, setStageFocused] = useState(false);
  const [canvasMounted, setCanvasMounted] = useState(false);

  // Defer downloading/mounting the heavy WebGL engine until Section 04 is approached
  useEffect(() => {
    if (canvasMounted || mode !== "model") return;
    const el = stageRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setCanvasMounted(true);
          obs.disconnect();
        }
      },
      { rootMargin: "320px" }
    );
    obs.observe(el);

    return () => obs.disconnect();
  }, [canvasMounted, mode]);

  // WASD / Arrow-Key Movement while pointer hovers or stage is focused
  useEffect(() => {
    if (mode !== "model") return;

    const handleKey = (e: KeyboardEvent, down: boolean) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;

      const key = e.key.toLowerCase();
      const ws = walkStateRef.current;

      if (key === "w") {
        ws.forward = down;
      } else if (key === "s") {
        ws.backward = down;
      } else if (key === "a") {
        ws.left = down;
      } else if (key === "d") {
        ws.right = down;
      } else if (stageFocused) {
        if (e.key === "ArrowUp") {
          e.preventDefault();
          ws.forward = down;
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          ws.backward = down;
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          ws.left = down;
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          ws.right = down;
        } else if (e.key === "+" || e.key === "=") {
          ws.zoomIn = down;
        } else if (e.key === "-") {
          ws.zoomOut = down;
        }
      }
    };

    const onDown = (e: KeyboardEvent) => handleKey(e, true);
    const onUp = (e: KeyboardEvent) => handleKey(e, false);
    const resetAll = () => {
      walkStateRef.current = {
        forward: false,
        backward: false,
        left: false,
        right: false,
        zoomIn: false,
        zoomOut: false,
      };
    };

    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("blur", resetAll);

    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("blur", resetAll);
    };
  }, [mode, stageFocused]);

  useEffect(() => {
    if (!guidedTour || mode !== "model") return;
    const interval = window.setInterval(() => {
      setCameraPreset((prev) => {
        const nextIdx = (PRESET_ORDER.indexOf(prev) + 1) % PRESET_ORDER.length;
        return PRESET_ORDER[nextIdx];
      });
    }, 4600);

    return () => window.clearInterval(interval);
  }, [guidedTour, mode]);

  const selectView = (key: CameraPresetId) => {
    setCanvasMounted(true);
    setGuidedTour(false);
    setIdleOrbit(false);
    setCameraPreset(key);
  };

  const toggleGuidedTour = () => {
    setCanvasMounted(true);
    setGuidedTour((prev) => {
      const next = !prev;
      if (next) {
        setIdleOrbit(false);
        setExplodeAmount(0);
        setCameraPreset("living_out");
      }
      return next;
    });
  };

  const setWalkFlag = (flag: keyof WalkState, active: boolean) => {
    if (active) setCanvasMounted(true);
    walkStateRef.current[flag] = active;
  };

  const activeChapter = SHOWCASE_CHAPTERS[activeIndex] ?? SHOWCASE_CHAPTERS[0];
  const activeCam = CAMERA_PRESETS[cameraPreset];

  return (
    <section
      data-nav-theme="dark"
      className="relative border-y border-[#85877E]/20 bg-[#151713] text-[#F2F0E9]"
    >
      {/* Header + Mode Switcher */}
      <div className="border-b border-[#85877E]/20 py-10 sm:py-14">
        <Container>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em] text-[#B7A17A]">
                <span>04</span>
                <span aria-hidden="true" className="h-px w-8 bg-[#B7A17A]/45" />
                <span>Interactive Spatial Studio · 8 Views + Free Walk</span>
              </div>
              <h2 className="font-serif text-[clamp(2.2rem,4.9vw,4.6rem)] leading-[1.03]">
                More than a residence. A{" "}
                <em className="font-normal italic text-[#B7A17A]">feeling</em>.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Architectural Showcase Mode"
              className="inline-flex w-full self-start border border-[#85877E]/35 bg-[#151713] p-1 sm:w-auto"
            >
              <button
                role="tab"
                type="button"
                aria-selected={mode === "model"}
                onClick={() => setMode("model")}
                className={cn(
                  "inline-flex flex-1 items-center justify-center gap-2 px-3.5 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors sm:flex-initial sm:px-4 sm:text-[11px]",
                  mode === "model"
                    ? "bg-[#B7A17A] text-[#151713]"
                    : "text-[#F2F0E9]/75 hover:text-[#F2F0E9]"
                )}
              >
                <Box aria-hidden="true" className="h-3.5 w-3.5" />
                <span>3D Pavilion Tour</span>
              </button>
              <button
                role="tab"
                type="button"
                aria-selected={mode === "sequence"}
                onClick={() => setMode("sequence")}
                className={cn(
                  "inline-flex flex-1 items-center justify-center gap-2 px-3.5 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors sm:flex-initial sm:px-4 sm:text-[11px]",
                  mode === "sequence"
                    ? "bg-[#B7A17A] text-[#151713]"
                    : "text-[#F2F0E9]/75 hover:text-[#F2F0E9]"
                )}
              >
                <Images aria-hidden="true" className="h-3.5 w-3.5" />
                <span>6-Frame Cinema</span>
              </button>
            </div>
          </div>
        </Container>
      </div>

      {mode === "model" ? (
        <div className="bg-[#151713]">
          {/* Engineering Controls Bar */}
          <div className="border-b border-[#85877E]/20 bg-[#1A1C17] py-3.5">
            <Container>
              <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => selectView("living_out")}
                    className={cn(
                      "inline-flex items-center gap-1.5 border px-3 py-2 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors",
                      cameraPreset === "living_out"
                        ? "border-[#B7A17A] bg-[#B7A17A] text-[#151713]"
                        : "border-[#B7A17A]/50 bg-[#151713] text-[#F2F0E9] hover:border-[#B7A17A]"
                    )}
                  >
                    <Eye aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Inside Living → Pool</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => selectView("suite_out")}
                    className={cn(
                      "inline-flex items-center gap-1.5 border px-3 py-2 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors",
                      cameraPreset === "suite_out"
                        ? "border-[#B7A17A] bg-[#B7A17A] text-[#151713]"
                        : "border-[#B7A17A]/50 bg-[#151713] text-[#F2F0E9] hover:border-[#B7A17A]"
                    )}
                  >
                    <Eye aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Upper Suite → Horizon</span>
                  </button>

                  <button
                    type="button"
                    onClick={toggleGuidedTour}
                    aria-pressed={guidedTour}
                    className={cn(
                      "inline-flex items-center gap-1.5 border px-3 py-2 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors",
                      guidedTour
                        ? "border-[#B7A17A] bg-[#B7A17A] text-[#151713]"
                        : "border-[#85877E]/45 bg-[#151713] text-[#B7A17A] hover:border-[#B7A17A]"
                    )}
                  >
                    {guidedTour ? (
                      <Pause aria-hidden="true" className="h-3.5 w-3.5" />
                    ) : (
                      <Play aria-hidden="true" className="h-3.5 w-3.5" />
                    )}
                    <span>{guidedTour ? "Stop Tour" : "Guided 8-View Tour"}</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <label className="flex items-center gap-2.5 border border-[#85877E]/35 bg-[#151713] px-3 py-2 text-[10px] uppercase tracking-[0.16em] text-[#F2F0E9]">
                    <Sun aria-hidden="true" className="h-3.5 w-3.5 text-[#B7A17A]" />
                    <span className="whitespace-nowrap">Sun {formatSunClock(sunHour)}</span>
                    <input
                      type="range"
                      min={6.5}
                      max={19.5}
                      step={0.25}
                      value={sunHour}
                      onChange={(e) => setSunHour(Number(e.target.value))}
                      aria-label="Solar time of day"
                      className="h-1 w-20 accent-[#B7A17A]"
                    />
                  </label>

                  <button
                    type="button"
                    onClick={() => setExplodeAmount((v) => (v > 0.1 ? 0 : 1))}
                    aria-pressed={explodeAmount > 0.1}
                    className={cn(
                      "inline-flex items-center gap-1.5 border px-3 py-2 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors",
                      explodeAmount > 0.1
                        ? "border-[#B7A17A] bg-[#B7A17A] text-[#151713]"
                        : "border-[#85877E]/35 bg-[#151713] text-[#F2F0E9] hover:border-[#B7A17A]"
                    )}
                  >
                    <Layers aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>{explodeAmount > 0.1 ? "Assemble" : "Explode"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setGuidedTour(false);
                      setIdleOrbit((v) => !v);
                    }}
                    aria-pressed={idleOrbit}
                    className={cn(
                      "inline-flex items-center gap-1.5 border px-3 py-2 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors",
                      idleOrbit
                        ? "border-[#B7A17A]/70 bg-[#151713] text-[#B7A17A]"
                        : "border-[#85877E]/35 bg-[#151713] text-[#F2F0E9]/80 hover:border-[#B7A17A]"
                    )}
                  >
                    <Orbit aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>{idleOrbit ? "Orbit: On" : "Orbit: Off"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowPins((v) => !v)}
                    aria-pressed={showPins}
                    className="border border-[#85877E]/35 bg-[#151713] px-3 py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[#F2F0E9]/80 hover:border-[#B7A17A]"
                  >
                    {showPins ? "Hide Pins" : "Show Pins"}
                  </button>
                </div>
              </div>
            </Container>
          </div>

          {/* Interactive 3D Stage + Walk Controls */}
          <div
            ref={stageRef}
            onMouseEnter={() => setStageFocused(true)}
            onMouseLeave={() => setStageFocused(false)}
            onTouchStart={() => setStageFocused(true)}
            className="relative h-[56svh] min-h-[360px] w-full overflow-hidden bg-[#151713] sm:h-[64svh] lg:h-[74svh]"
          >
            {canvasMounted ? (
              <PavilionCanvas
                preset={cameraPreset}
                sunHour={sunHour}
                explodeAmount={explodeAmount}
                idleOrbit={idleOrbit}
                showPins={showPins}
                walkStateRef={walkStateRef}
                onSelectPreset={selectView}
                onUserMove={() => {
                  setGuidedTour(false);
                  setIdleOrbit(false);
                }}
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#151713] p-6 text-center">
                <span className="h-px w-10 bg-[#B7A17A]/50" />
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#B7A17A]">
                  3D Pavilion Studio · Interactive Spatial Engine
                </p>
                <button
                  type="button"
                  onClick={() => setCanvasMounted(true)}
                  className="mt-1 border border-[#B7A17A]/60 px-4 py-2 text-[10px] uppercase tracking-[0.22em] text-[#F2F0E9] transition-colors hover:border-[#B7A17A] hover:bg-[#B7A17A] hover:text-[#151713]"
                >
                  Initialize 3D Viewport
                </button>
              </div>
            )}

            {/* Top Left Control Legend */}
            <div className="pointer-events-none absolute top-4 left-4 z-20 sm:left-8">
              <span className="border border-[#B7A17A]/40 bg-[#151713]/90 px-3 py-1.5 text-[9px] uppercase tracking-[0.18em] text-[#B7A17A] sm:text-[10px]">
                Drag: Look · Right-Drag: Pan · WASD / Pad: Move
              </span>
            </div>

            {/* Holdable On-Screen Walk & Zoom Controls */}
            <div className="absolute right-4 bottom-4 z-20 flex items-end gap-2 sm:right-8 sm:bottom-6">
              {/* Zoom +/- */}
              <div className="flex flex-col border border-[#85877E]/40 bg-[#151713]/90">
                <button
                  type="button"
                  aria-label="Move closer / Zoom in"
                  onPointerDown={() => setWalkFlag("zoomIn", true)}
                  onPointerUp={() => setWalkFlag("zoomIn", false)}
                  onPointerLeave={() => setWalkFlag("zoomIn", false)}
                  className="flex h-9 w-9 items-center justify-center border-b border-[#85877E]/30 text-[#F2F0E9] active:bg-[#B7A17A] active:text-[#151713]"
                >
                  <Plus className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Move back / Zoom out"
                  onPointerDown={() => setWalkFlag("zoomOut", true)}
                  onPointerUp={() => setWalkFlag("zoomOut", false)}
                  onPointerLeave={() => setWalkFlag("zoomOut", false)}
                  className="flex h-9 w-9 items-center justify-center text-[#F2F0E9] active:bg-[#B7A17A] active:text-[#151713]"
                >
                  <Minus className="h-4 w-4" />
                </button>
              </div>

              {/* 4-Way Walk D-Pad */}
              <div className="grid grid-cols-3 gap-0.5 border border-[#85877E]/40 bg-[#151713]/90 p-1">
                <div />
                <button
                  type="button"
                  aria-label="Walk forward"
                  onPointerDown={() => setWalkFlag("forward", true)}
                  onPointerUp={() => setWalkFlag("forward", false)}
                  onPointerLeave={() => setWalkFlag("forward", false)}
                  className="flex h-8 w-8 items-center justify-center border border-[#85877E]/25 text-[#F2F0E9] hover:border-[#B7A17A] active:bg-[#B7A17A] active:text-[#151713]"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <div />
                <button
                  type="button"
                  aria-label="Strafe left"
                  onPointerDown={() => setWalkFlag("left", true)}
                  onPointerUp={() => setWalkFlag("left", false)}
                  onPointerLeave={() => setWalkFlag("left", false)}
                  className="flex h-8 w-8 items-center justify-center border border-[#85877E]/25 text-[#F2F0E9] hover:border-[#B7A17A] active:bg-[#B7A17A] active:text-[#151713]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Walk backward"
                  onPointerDown={() => setWalkFlag("backward", true)}
                  onPointerUp={() => setWalkFlag("backward", false)}
                  onPointerLeave={() => setWalkFlag("backward", false)}
                  className="flex h-8 w-8 items-center justify-center border border-[#85877E]/25 text-[#F2F0E9] hover:border-[#B7A17A] active:bg-[#B7A17A] active:text-[#151713]"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Strafe right"
                  onPointerDown={() => setWalkFlag("right", true)}
                  onPointerUp={() => setWalkFlag("right", false)}
                  onPointerLeave={() => setWalkFlag("right", false)}
                  className="flex h-8 w-8 items-center justify-center border border-[#85877E]/25 text-[#F2F0E9] hover:border-[#B7A17A] active:bg-[#B7A17A] active:text-[#151713]"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Dedicated View Info & 8-Viewpoints Selector Bar */}
          <div className="border-t border-[#85877E]/20 bg-[#151713] py-6 sm:py-8">
            <Container className="space-y-5">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="border border-[#B7A17A]/50 bg-[#B7A17A]/15 px-2.5 py-0.5 text-[9px] font-medium uppercase tracking-[0.22em] text-[#B7A17A]">
                      {activeCam.badge}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#85877E]">
                      View {activeCam.code} / 08 · Hold WASD or D-pad to walk freely
                    </span>
                  </div>
                  <p className="mt-1.5 font-serif text-2xl text-[#FFFFFF] sm:text-3xl">
                    {activeCam.label}
                  </p>
                  <p className="mt-1 max-w-2xl text-xs font-light text-[#F2F0E9]/82 sm:text-sm">
                    {activeCam.caption}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
                {PRESET_ORDER.map((presetKey) => {
                  const item = CAMERA_PRESETS[presetKey];
                  const selected = cameraPreset === presetKey;
                  const isInside = item.badge === "Inside → Out" || item.badge === "Interior";

                  return (
                    <button
                      key={presetKey}
                      type="button"
                      onClick={() => selectView(presetKey)}
                      className={cn(
                        "group flex flex-col justify-between border px-3 py-2.5 text-left transition-all",
                        selected
                          ? "border-[#B7A17A] bg-[#B7A17A] text-[#151713]"
                          : isInside
                            ? "border-[#B7A17A]/45 bg-[#20221D] text-[#F2F0E9] hover:border-[#B7A17A]"
                            : "border-[#F2F0E9]/20 bg-[#1A1C17] text-[#F2F0E9]/85 hover:border-[#B7A17A]"
                      )}
                    >
                      <div className="flex items-center justify-between gap-1 text-[9px] uppercase tracking-[0.16em]">
                        <span>{item.code}</span>
                        <span
                          className={cn(
                            selected
                              ? "text-[#151713]/80"
                              : isInside
                                ? "text-[#B7A17A]"
                                : "text-[#85877E]"
                          )}
                        >
                          {item.badge}
                        </span>
                      </div>
                      <span className="mt-1 truncate text-[10px] font-medium tracking-[0.06em]">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Container>
          </div>
        </div>
      ) : (
        <div className="relative h-[70svh] min-h-[460px] w-full overflow-hidden lg:h-[82svh]">
          {SHOWCASE_CHAPTERS.map((chapter, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={chapter.id}
                aria-hidden={!isActive}
                className={cn(
                  "absolute inset-0 transition-opacity duration-700 ease-out",
                  isActive ? "z-10 opacity-100" : "z-0 opacity-0"
                )}
              >
                <Image
                  src={chapter.src}
                  alt={chapter.alt}
                  fill
                  sizes="100vw"
                  quality={85}
                  loading={idx === 0 ? "eager" : "lazy"}
                  className="object-cover"
                />
              </div>
            );
          })}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#151713] via-[#151713]/20 to-[#151713]/45"
          />

          <div className="absolute inset-x-0 bottom-0 z-30 pb-8 sm:pb-14">
            <Container>
              <div className="flex flex-col gap-5 border-t border-[#F2F0E9]/20 pt-5 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-xl">
                  <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#B7A17A]">
                    Perspective {activeChapter.index} / 06
                  </span>
                  <h3 className="mt-2 font-serif text-3xl text-[#FFFFFF] sm:text-5xl">
                    {activeChapter.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed font-light text-[#F2F0E9]/85 sm:text-base">
                    {activeChapter.caption}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:flex lg:flex-wrap">
                  {SHOWCASE_CHAPTERS.map((chapter, idx) => (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        "border px-3 py-2 text-left text-[10px] font-medium uppercase tracking-[0.16em] transition-all",
                        idx === activeIndex
                          ? "border-[#B7A17A] bg-[#B7A17A] text-[#151713]"
                          : "border-[#F2F0E9]/25 bg-[#151713]/85 text-[#F2F0E9]/85 hover:border-[#B7A17A]"
                      )}
                    >
                      {chapter.index} · {chapter.title}
                    </button>
                  ))}
                </div>
              </div>
            </Container>
          </div>
        </div>
      )}
    </section>
  );
}
