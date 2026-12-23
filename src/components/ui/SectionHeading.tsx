import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
  action?: ReactNode;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  tone = "dark",
  align = "left",
  className,
  action,
}: SectionHeadingProps) {
  const isLight = tone === "light";

  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" ? "items-center text-center" : "items-start text-left",
        action ? "lg:flex-row lg:items-end lg:justify-between" : "",
        className
      )}
    >
      <div className={cn(align === "center" ? "max-w-2xl" : "max-w-3xl")}>
        <div
          className={cn(
            "mb-4 flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.24em]",
            align === "center" ? "justify-center" : "justify-start",
            isLight ? "text-[#151713]/65" : "text-[#B7A17A]"
          )}
        >
          {index ? (
            <>
              <span className={isLight ? "text-[#B7A17A]" : "text-[#B7A17A]"}>{index}</span>
              <span
                aria-hidden="true"
                className={cn("h-px w-8", isLight ? "bg-[#151713]/25" : "bg-[#B7A17A]/45")}
              />
            </>
          ) : null}
          <span>{eyebrow}</span>
        </div>

        <h2
          className={cn(
            "font-serif text-[clamp(2.2rem,4.6vw,4.35rem)] leading-[1.06] font-normal",
            isLight ? "text-[#151713]" : "text-[#F2F0E9]"
          )}
        >
          {title}
        </h2>

        {description ? (
          <p
            className={cn(
              "mt-5 max-w-xl text-[15px] leading-[1.8] font-light sm:text-base",
              align === "center" ? "mx-auto" : "",
              isLight ? "text-[#151713]/75" : "text-[#F2F0E9]/72"
            )}
          >
            {description}
          </p>
        ) : null}
      </div>

      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
