import type { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";
import { Container, type ContainerSize } from "./Container";

export type SectionVariant = "default" | "surface" | "gradient" | "transparent";

export type SectionSpacing = "none" | "compact" | "normal" | "large";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  variant?: SectionVariant;
  spacing?: SectionSpacing;
  containerSize?: ContainerSize;
  containerClassName?: string;
  contained?: boolean;
}

const variants: Record<SectionVariant, string> = {
  default: "bg-background",
  surface: "bg-surface",
  gradient: "bg-linear-to-b from-background via-primary/5 to-background",
  transparent: "bg-transparent",
};

const spacings: Record<SectionSpacing, string> = {
  none: "py-0",
  compact: "py-12 lg:py-16",
  normal: "section-spacing",
  large: "py-20 lg:py-32",
};

export function Section({
  variant = "default",
  spacing = "normal",
  containerSize = "lg",
  containerClassName,
  contained = true,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      {...props}
      className={cn(
        "relative",
        variants[variant],
        spacings[spacing],
        className,
      )}
    >
      {contained ? (
        <Container size={containerSize} className={containerClassName}>
          {children}
        </Container>
      ) : (
        children
      )}
    </section>
  );
}
