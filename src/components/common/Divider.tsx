import type { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

export type DividerVariant = "default" | "strong" | "accent" | "gradient";

export interface DividerProps extends HTMLAttributes<HTMLDivElement> {
  variant?: DividerVariant;
  orientation?: "horizontal" | "vertical";
  decorative?: boolean;
}

const variants: Record<DividerVariant, string> = {
  default: "bg-border",
  strong: "bg-zinc-600",
  accent: "bg-primary",
  gradient: "from-transparent via-primary to-transparent",
};

export function Divider({
  variant = "default",
  orientation = "horizontal",
  decorative = true,
  className,
  ...props
}: DividerProps) {
  const isVertical = orientation === "vertical";

  return (
    <div
      {...props}
      role={decorative ? undefined : "separator"}
      aria-hidden={decorative ? true : undefined}
      aria-orientation={decorative ? undefined : orientation}
      className={cn(
        "shrink-0",
        isVertical ? "h-6 w-px" : "h-px w-full",
        variants[variant],
        variant === "gradient" &&
          (isVertical ? "bg-linear-to-b" : "bg-linear-to-r"),
        className,
      )}
    />
  );
}
