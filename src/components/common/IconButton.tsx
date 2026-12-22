import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";
import type { ButtonVariant, ButtonSize } from "./Button";

export interface IconButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> {
  icon: ReactNode;
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  rounded?: boolean;
}

const variants: Record<ButtonVariant, string> = {
  primary: "border-transparent bg-primary-hover text-white hover:bg-indigo-700",
  secondary:
    "border-border bg-surface text-foreground hover:border-primary hover:text-accent",
  outline: "border-primary bg-transparent text-accent hover:bg-primary/10",
  ghost:
    "border-transparent bg-transparent text-secondary hover:bg-surface hover:text-foreground",
};

const sizes: Record<ButtonSize, string> = {
  sm: "size-9",
  md: "size-11",
  lg: "size-13",
};

export function IconButton({
  icon,
  label,
  variant = "secondary",
  size = "md",
  rounded = false,
  className,
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <button
      {...props}
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex shrink-0 items-center justify-center border",
        "transition-all duration-150 ease-smooth",
        "active:scale-95",
        "disabled:pointer-events-none disabled:opacity-50",
        rounded ? "rounded-full" : "rounded-button",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      <span aria-hidden="true">{icon}</span>
    </button>
  );
}
