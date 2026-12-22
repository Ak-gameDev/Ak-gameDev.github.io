import type { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

export type LogoVariant = "filled" | "outline" | "subtle";

export type LogoSize = "sm" | "md" | "lg";

export interface LogoProps extends HTMLAttributes<HTMLSpanElement> {
  initials: string;
  name?: string;
  showName?: boolean;
  variant?: LogoVariant;
  size?: LogoSize;
}

const variants: Record<LogoVariant, string> = {
  filled: "border-transparent bg-primary-hover text-white",
  outline: "border-primary bg-transparent text-accent",
  subtle: "border-border bg-surface-elevated text-accent",
};

const sizes: Record<LogoSize, string> = {
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-12 text-base",
};

const nameSizes: Record<LogoSize, string> = {
  sm: "text-base",
  md: "text-lg",
  lg: "text-xl",
};

export function Logo({
  initials,
  name,
  showName = true,
  variant = "filled",
  size = "md",
  className,
  ...props
}: LogoProps) {
  const normalizedInitials = initials.trim().toUpperCase();

  return (
    <span
      {...props}
      className={cn("inline-flex items-center gap-3 font-heading", className)}
    >
      <span
        aria-hidden={showName && !!name ? true : undefined}
        className={cn(
          "inline-flex shrink-0 items-center justify-center",
          "rounded-button border font-bold tracking-tight",
          variants[variant],
          sizes[size],
        )}
      >
        {normalizedInitials}
      </span>

      {showName && name && (
        <span
          className={cn(
            "font-bold tracking-tight text-foreground",
            nameSizes[size],
          )}
        >
          {name}
          <span className="text-accent" aria-hidden="true">
            .
          </span>
        </span>
      )}
    </span>
  );
}
