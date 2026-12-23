import { AnimatedReveal } from "@/components/animation";

import type { Experience } from "@/types";

import { cn } from "@/utils/cn";

import { ExperienceCard } from "./ExperienceCard";

interface ExperienceTimelineProps {
  experiences: readonly Experience[];
}

export function ExperienceTimeline({ experiences }: ExperienceTimelineProps) {
  if (experiences.length === 0) {
    return null;
  }

  return (
    <ol aria-label="Professional experience timeline" className="space-y-8">
      {experiences.map((experience, index) => {
        const isLatest = index === 0;
        const isLast = index === experiences.length - 1;

        return (
          <li key={experience.id} className="relative min-w-0 pl-6 sm:pl-10">
            {!isLast && (
              <div
                className="pointer-events-none absolute top-6 -bottom-14 left-1.25 w-px bg-border sm:left-2.25"
                aria-hidden="true"
              />
            )}

            <div
              className={cn(
                "pointer-events-none absolute top-6 left-0 z-10 size-3 rounded-full border-2 sm:size-5",
                isLatest
                  ? "border-accent bg-primary shadow-glow"
                  : "border-muted bg-surface-elevated",
              )}
              aria-hidden="true"
            />

            <AnimatedReveal
              direction="up"
              duration={0.4}
              distance={24}
              amount={0.05}
              className="min-w-0"
            >
              <ExperienceCard experience={experience} isLatest={isLatest} />
            </AnimatedReveal>
          </li>
        );
      })}
    </ol>
  );
}
