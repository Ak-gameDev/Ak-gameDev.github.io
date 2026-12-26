import { Card, DynamicIcon } from "@/components/common";

import type { SkillCategory } from "@/types";

import { getSkillTechnologies } from "@/utils/skillUtils";

import { TechnologyTile } from "./TechnologyTile";

interface CoreExpertiseCardProps {
  category: SkillCategory;
}

export function CoreExpertiseCard({ category }: CoreExpertiseCardProps) {
  const technologies = getSkillTechnologies(category);

  if (technologies.length === 0) {
    return null;
  }

  return (
    <Card
      padding="lg"
      className="relative isolate overflow-hidden border-primary/30"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 -z-10 size-80 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="space-y-8">
        <div className="flex items-start gap-4">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-card border border-primary/20 bg-primary/10 text-accent">
            <DynamicIcon iconKey={category.iconKey ?? "gamepad"} size={28} />
          </div>

          <div className="min-w-0 space-y-2">
            <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
              {category.title}
            </h3>

            {category.description && (
              <p className="text-sm leading-relaxed text-secondary sm:text-base">
                {category.description}
              </p>
            )}
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {technologies.map((technology) => (
            <TechnologyTile key={technology.id} technology={technology} />
          ))}
        </ul>
      </div>
    </Card>
  );
}
