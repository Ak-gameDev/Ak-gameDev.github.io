import type { ReactNode } from "react";

import { AnimatedReveal } from "@/components/animation";

interface CaseStudySectionProps {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
}

export function CaseStudySection({
  id,
  title,
  description,
  children,
}: CaseStudySectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="space-y-6">
      <AnimatedReveal direction="up">
        <div className="space-y-3">
          <div
            className="h-1 w-10 rounded-full bg-primary"
            aria-hidden="true"
          />

          <h2
            id={headingId}
            className="font-heading text-2xl font-semibold text-foreground sm:text-3xl"
          >
            {title}
          </h2>

          {description && (
            <p className="max-w-3xl text-base leading-relaxed text-secondary">
              {description}
            </p>
          )}
        </div>
      </AnimatedReveal>

      <AnimatedReveal direction="up">{children}</AnimatedReveal>
    </section>
  );
}
