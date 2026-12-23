"use client";

import { useEffect, useRef } from "react";
import { Container } from "@/components/ui/Container";

const STUDIO_METRICS = [
  {
    value: 12,
    suffix: "+",
    padZero: false,
    label: "Years of Design Vision",
    note: "Conceptual architectural horizon (Demo)",
  },
  {
    value: 35,
    suffix: "+",
    padZero: false,
    label: "Conceptual Residences",
    note: "Illustrative spatial studies (Demo)",
  },
  {
    value: 8,
    suffix: "",
    padZero: true,
    label: "Design Principles",
    note: "Climate & craft discipline (Demo)",
  },
];

export function Statistics() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    const counters = root.querySelectorAll<HTMLElement>("[data-count-target]");

    const runCounters = () => {
      const start = performance.now();
      const duration = 1150;

      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);

        counters.forEach((el) => {
          const target = Number(el.dataset.countTarget || 0);
          const suffix = el.dataset.countSuffix || "";
          const pad = el.dataset.countPad === "true";
          const val = Math.round(target * eased);
          el.textContent = `${pad ? String(val).padStart(2, "0") : String(val)}${suffix}`;
        });

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          runCounters();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(root);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      data-nav-theme="dark"
      className="border-y border-[#85877E]/20 bg-[#151713] py-28 text-[#F2F0E9] sm:py-36"
    >
      <Container>
        <div className="mb-14 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em] text-[#B7A17A]">
            <span>06</span>
            <span aria-hidden="true" className="h-px w-8 bg-[#B7A17A]/45" />
            <span>Studio Benchmarks (Demo Values)</span>
          </div>
          <p className="text-xs tracking-[0.1em] text-[#85877E]">
            Fictional placeholder metrics created solely for demonstration.
          </p>
        </div>

        <div className="grid border border-[#85877E]/25 md:grid-cols-3">
          {STUDIO_METRICS.map((metric) => {
            const initialDisplay = `${metric.padZero ? String(metric.value).padStart(2, "0") : metric.value}${metric.suffix}`;
            return (
              <div
                key={metric.label}
                className="relative flex flex-col justify-between border-b border-[#85877E]/25 p-8 sm:p-12 md:border-r md:border-b-0 md:last:border-r-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-3 left-3 text-xs text-[#B7A17A]/45"
                >
                  +
                </span>
                <p
                  data-count-target={metric.value}
                  data-count-suffix={metric.suffix}
                  data-count-pad={metric.padZero ? "true" : "false"}
                  className="font-serif text-[clamp(3.6rem,9vw,8.5rem)] leading-none font-normal text-[#B7A17A]"
                >
                  {initialDisplay}
                </p>
                <div className="mt-10 border-t border-[#85877E]/20 pt-5">
                  <p className="font-serif text-2xl text-[#F2F0E9]">{metric.label}</p>
                  <p className="mt-1.5 text-[10px] uppercase tracking-[0.2em] text-[#85877E]">
                    {metric.note}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
