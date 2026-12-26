import { Card, DynamicIcon } from "@/components/common";

import type { ProjectFeature } from "@/types";

import { CaseStudySection } from "./CaseStudySection";

interface ProjectFeaturesProps {
  features: readonly ProjectFeature[];
}

export function ProjectFeatures({ features }: ProjectFeaturesProps) {
  if (features.length === 0) {
    return null;
  }

  return (
    <CaseStudySection id="project-features" title="Key Features">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Card
            key={feature.id}
            padding="md"
            hoverable
            className="flex h-full flex-col gap-4"
          >
            <div className="flex size-12 items-center justify-center rounded-button border border-primary/20 bg-primary/10 text-accent">
              <DynamicIcon iconKey={feature.iconKey ?? "gamepad"} size={24} />
            </div>

            <h3 className="font-heading text-xl font-semibold text-foreground">
              {feature.title}
            </h3>

            <p className="text-sm leading-relaxed text-secondary sm:text-base">
              {feature.description}
            </p>
          </Card>
        ))}
      </div>
    </CaseStudySection>
  );
}
