import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";

export interface TechnologyTagProps extends HTMLAttributes<HTMLSpanElement> {
  name: string;
  icon?: ReactNode;
  iconColor?: string;
  size?: "sm" | "md";
}

const sizes = {
  sm: "gap-1.5 px-2 py-1 text-xs",
  md: "gap-2 px-3 py-1.5 text-sm",
};

export function TechnologyTag({
  name,
  icon,
  iconColor,
  size = "sm",
  className,
  ...props
}: TechnologyTagProps) {
  return (
    <span
      {...props}
      className={cn(
        "inline-flex w-fit items-center rounded-md",
        "border border-border bg-surface-elevated",
        "font-medium text-zinc-300",
        sizes[size],
        className,
      )}
    >
      {icon && (
        <span
          className="inline-flex shrink-0 items-center justify-center"
          style={{ color: iconColor }}
          aria-hidden="true"
        >
          {icon}
        </span>
      )}

      {name}
    </span>
  );
}
