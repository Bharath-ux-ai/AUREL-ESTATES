"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Residences", href: "/residences", index: "01" },
  { label: "Architecture", href: "/architecture", index: "02" },
  { label: "About", href: "/about", index: "03" },
  { label: "Contact", href: "/contact", index: "04" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mobileOpen, setMobileOpen] = useState(false);
  const sectionsRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    sectionsRef.current = Array.from(
      document.querySelectorAll<HTMLElement>("[data-nav-theme]")
    );

    let rafId = 0;

    const evaluateNavbarState = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled(y > 48);

      let activeTheme: "dark" | "light" = "dark";
      for (const section of sectionsRef.current) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 76 && rect.bottom > 76) {
          activeTheme = section.dataset.navTheme === "light" ? "light" : "dark";
          break;
        }
      }
      setTheme(activeTheme);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(evaluateNavbarState);
      }
    };

    evaluateNavbarState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isLightSurface = scrolled && theme === "light" && !mobileOpen;
  const isDarkScrolled = (scrolled && theme === "dark") || mobileOpen;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-colors duration-300 ease-out",
          isLightSurface
            ? "border-b border-[#151713]/15 bg-[#F2F0E9]/95 text-[#151713]"
            : isDarkScrolled
              ? "border-b border-[#85877E]/25 bg-[#151713]/95 text-[#F2F0E9]"
              : "border-b border-transparent bg-gradient-to-b from-[#151713]/75 via-[#151713]/25 to-transparent text-[#F2F0E9]"
        )}
      >
        <div className="mx-auto flex h-18 w-full max-w-[1600px] items-center justify-between px-4 sm:h-20 sm:px-8 md:px-12 lg:px-16">
          <Link
            href="/"
            className="group relative z-50 flex items-center gap-3 focus-visible:outline-offset-4"
            aria-label="AUREL ESTATES Home"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0 text-[#B7A17A] transition-transform duration-300 group-hover:scale-105"
            >
              <rect x="2" y="2" width="20" height="20" stroke="currentColor" strokeWidth="1" />
              <path d="M6.5 18L12 6.5L17.5 18" stroke="currentColor" strokeWidth="1.15" />
              <path d="M8.5 14H15.5" stroke="currentColor" strokeWidth="1" />
            </svg>
            <span className="font-serif text-base tracking-[0.18em] sm:text-xl">
              AUREL ESTATES
            </span>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-9 md:flex lg:gap-11"
          >
            {NAV_ITEMS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative py-1 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors duration-200",
                    active
                      ? "text-[#B7A17A]"
                      : isLightSurface
                        ? "text-[#151713]/85 hover:text-[#151713]"
                        : "text-[#F2F0E9]/85 hover:text-[#B7A17A]"
                  )}
                >
                  {item.label}
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-[#B7A17A]"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className={cn(
                "hidden items-center gap-2 border px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors duration-200 md:inline-flex",
                isLightSurface
                  ? "border-[#151713]/40 text-[#151713] hover:border-[#151713] hover:bg-[#151713] hover:text-[#F2F0E9]"
                  : "border-[#B7A17A]/70 text-[#F2F0E9] hover:border-[#B7A17A] hover:bg-[#B7A17A] hover:text-[#151713]"
              )}
            >
              <span>Enquire</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-overlay"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className={cn(
                "relative z-50 inline-flex h-10 w-10 items-center justify-center border transition-colors md:hidden",
                isLightSurface
                  ? "border-[#151713]/25 text-[#151713]"
                  : "border-[#85877E]/35 text-[#F2F0E9]"
              )}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-navigation-overlay"
        role="dialog"
        aria-modal="true"
        aria-hidden={!mobileOpen}
        aria-label="Mobile Navigation"
        className={cn(
          "fixed inset-0 z-30 flex flex-col justify-between bg-[#151713] px-6 pt-24 pb-8 text-[#F2F0E9] transition-opacity duration-300 ease-out md:hidden",
          mobileOpen
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        )}
      >
        <div className="flex flex-col gap-5">
          <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#B7A17A]">
            Navigation
          </span>
          <nav aria-label="Mobile Links" className="flex flex-col border-t border-[#85877E]/25">
            {NAV_ITEMS.map((item, idx) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <div
                  key={item.href}
                  style={{
                    transitionDelay: mobileOpen ? `${35 + idx * 45}ms` : "0ms",
                  }}
                  className={cn(
                    "transition-[opacity,transform] duration-300 ease-out",
                    mobileOpen ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                  )}
                >
                  <Link
                    href={item.href}
                    tabIndex={mobileOpen ? undefined : -1}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-baseline justify-between border-b border-[#85877E]/25 py-4"
                  >
                    <span
                      className={cn(
                        "font-serif text-3xl",
                        active ? "text-[#B7A17A]" : "text-[#F2F0E9]"
                      )}
                    >
                      {item.label}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[#85877E]">
                      {item.index}
                    </span>
                  </Link>
                </div>
              );
            })}
          </nav>
        </div>

        <div className="space-y-4 border-t border-[#85877E]/25 pt-5">
          <div>
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#85877E]">
              Studio Location
            </span>
            <p className="mt-0.5 text-sm text-[#F2F0E9]/85">Coimbatore, Tamil Nadu, India</p>
          </div>
          <Link
            href="/contact"
            tabIndex={mobileOpen ? undefined : -1}
            onClick={() => setMobileOpen(false)}
            className="flex w-full items-center justify-center gap-3 border border-[#B7A17A] bg-[#B7A17A] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#151713]"
          >
            <span>Schedule Consultation</span>
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </>
  );
}
