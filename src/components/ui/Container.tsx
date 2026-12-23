import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: "default" | "wide" | "narrow";
}

export function Container({
  children,
  className,
  size = "default",
}: ContainerProps) {
  const maxWidth =
    size === "narrow"
      ? "max-w-[960px]"
      : size === "wide"
        ? "max-w-[1600px]"
        : "max-w-[1380px]";

  return (
    <div className={cn("mx-auto w-full px-5 sm:px-8 md:px-12 lg:px-16", maxWidth, className)}>
      {children}
    </div>
  );
}
