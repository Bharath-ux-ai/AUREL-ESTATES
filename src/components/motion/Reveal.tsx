"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  variant?: "fade-up" | "image-mask";
  delay?: number;
  y?: number;
}

/**
 * Flicker-free scroll reveal using IntersectionObserver and GPU transforms.
 * Above-the-fold sections remain immediately visible without SSR->client opacity flashes.
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [hidden, setHidden] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    // Only animate elements that start below the initial viewport fold
    if (rect.top <= window.innerHeight * 0.95) {
      setShown(true);
      return;
    }

    setHidden(true);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: hidden && shown ? `${Math.round(delay * 1000)}ms` : "0ms",
      }}
      className={cn(
        "transition-all duration-700 ease-out will-change-transform",
        hidden && !shown ? "translate-y-6 opacity-0" : "translate-y-0 opacity-100",
        className
      )}
    >
      {children}
    </div>
  );
}
