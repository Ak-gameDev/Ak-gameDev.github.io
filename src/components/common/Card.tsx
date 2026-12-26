import type { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

export type CardVariant =
  "default" | "elevated" | "highlighted" | "transparent";

export type CardPadding = "none" | "sm" | "md" | "lg";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
  hoverable?: boolean;
}

const variants: Record<CardVariant, string> = {
  default: "border-border bg-surface",
  elevated: "border-zinc-700 bg-surface-elevated shadow-card",
  highlighted: "border-primary bg-surface shadow-glow",
  transparent: "border-border bg-transparent",
};

const paddings: Record<CardPadding, string> = {
  none: "p-0",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export function Card({
  variant = "default",
  padding = "md",
  hoverable = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      {...props}
      className={cn(
        "rounded-card border",
        variants[variant],
        paddings[padding],
        hoverable &&
          "transition-all duration-250 ease-smooth hover:-translate-y-1 hover:border-primary hover:shadow-glow",
        className,
      )}
    >
      {children}
    </div>
  );
}
