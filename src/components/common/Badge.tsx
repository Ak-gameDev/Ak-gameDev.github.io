import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";

export type BadgeVariant =
  "default" | "primary" | "success" | "warning" | "error" | "outline";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: "sm" | "md";
  icon?: ReactNode;
  dot?: boolean;
}

const variants: Record<BadgeVariant, string> = {
  default: "border-zinc-700 bg-surface-elevated text-zinc-300",
  primary: "border-primary/30 bg-primary/10 text-accent",
  success: "border-success/30 bg-success/10 text-green-300",
  warning: "border-warning/30 bg-warning/10 text-amber-300",
  error: "border-error/30 bg-error/10 text-red-300",
  outline: "border-zinc-700 bg-transparent text-secondary",
};

const sizes = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-3 py-1 text-sm",
};

export function Badge({
  variant = "default",
  size = "sm",
  icon,
  dot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      {...props}
      className={cn(
        "inline-flex w-fit items-center gap-1.5",
        "rounded-full border font-medium",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {dot && (
        <span
          className="size-1.5 shrink-0 rounded-full bg-current"
          aria-hidden="true"
        />
      )}

      {icon && <span aria-hidden="true">{icon}</span>}

      {children}
    </span>
  );
}
