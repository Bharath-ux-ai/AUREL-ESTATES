import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "ghost-light" | "ghost-dark";

interface EditorialButtonProps {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  children: ReactNode;
  variant?: ButtonVariant;
  withArrow?: boolean;
  className?: string;
  ariaLabel?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border border-[#B7A17A] bg-[#B7A17A] text-[#151713] hover:bg-[#c5b08b] hover:border-[#c5b08b]",
  outline:
    "border border-[#B7A17A]/65 bg-transparent text-[#F2F0E9] hover:bg-[#B7A17A] hover:text-[#151713] hover:border-[#B7A17A]",
  "ghost-light":
    "border border-[#F2F0E9]/30 bg-[#151713]/35 text-[#F2F0E9] backdrop-blur-sm hover:border-[#B7A17A] hover:text-[#B7A17A]",
  "ghost-dark":
    "border border-[#151713]/30 bg-transparent text-[#151713] hover:bg-[#151713] hover:text-[#F2F0E9] hover:border-[#151713]",
};

export function Button({
  href,
  onClick,
  type = "button",
  disabled = false,
  children,
  variant = "outline",
  withArrow = true,
  className,
  ariaLabel,
}: EditorialButtonProps) {
  const baseClass = cn(
    "group inline-flex items-center justify-center gap-3 px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] transition-all duration-400 ease-out",
    "disabled:cursor-not-allowed disabled:opacity-45",
    variantClasses[variant],
    className
  );

  const inner = (
    <>
      <span>{children}</span>
      {withArrow ? (
        <ArrowRight
          aria-hidden="true"
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
        />
      ) : null}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={baseClass} aria-label={ariaLabel}>
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClass}
      aria-label={ariaLabel}
    >
      {inner}
    </button>
  );
}
