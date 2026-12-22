import type { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

export interface SectionTitleProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "title"
> {
  title: string;
  accent?: string;
  eyebrow?: string;
  number?: number;
  description?: string;
  align?: "left" | "center";
  headingId?: string;
  showLine?: boolean;
}

export function SectionTitle({
  title,
  accent,
  eyebrow,
  number,
  description,
  align = "left",
  headingId,
  showLine = true,
  className,
  ...props
}: SectionTitleProps) {
  const formattedNumber =
    number !== undefined ? String(number).padStart(2, "0") : undefined;

  return (
    <div
      {...props}
      className={cn(
        "mb-8 flex flex-col gap-4 lg:mb-12",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {(eyebrow || formattedNumber) && (
        <div className="flex items-center gap-3">
          {showLine && (
            <span className="h-0.5 w-6 bg-primary" aria-hidden="true" />
          )}

          <span className="text-xs font-semibold tracking-widest text-accent uppercase">
            {formattedNumber}
            {formattedNumber && eyebrow && " / "}
            {eyebrow}
          </span>
        </div>
      )}

      <h2
        id={headingId}
        className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
      >
        {title}

        {accent && <span className="text-accent"> {accent}</span>}
      </h2>

      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-secondary">
          {description}
        </p>
      )}
    </div>
  );
}
