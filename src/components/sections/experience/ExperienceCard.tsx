import { ExternalLink } from "lucide-react";

import { Badge, Card, Divider } from "@/components/common";

import type { Experience } from "@/types";

import { cn } from "@/utils/cn";
import { isCurrentExperience } from "@/utils/experienceUtils";
import { getSafeExternalUrl } from "@/utils/mediaUtils";

import { CompanyLogo } from "./CompanyLogo";
import { ExperienceMetadata } from "./ExperienceMetadata";
import { ExperienceResponsibilities } from "./ExperienceResponsibilities";
import { ExperienceAchievements } from "./ExperienceAchievements";
import { ExperienceTechnologies } from "./ExperienceTechnologies";
import { ExperienceRelatedProjects } from "./ExperienceRelatedProjects";

interface ExperienceCardProps {
  experience: Experience;
  isLatest?: boolean;
}

export function ExperienceCard({
  experience,
  isLatest = false,
}: ExperienceCardProps) {
  const isCurrent = isCurrentExperience(experience);
  const companyWebsite = experience.companyWebsite
    ? getSafeExternalUrl(experience.companyWebsite)
    : undefined;

  return (
    <Card
      padding="lg"
      className={cn("space-y-6", isLatest && "border-primary/50 shadow-glow")}
    >
      <header className="space-y-5">
        {(isLatest || isCurrent) && (
          <div className="flex flex-wrap gap-2">
            {isLatest && (
              <Badge variant="primary" size="sm">
                Most Recent Experience
              </Badge>
            )}

            {isCurrent && (
              <Badge variant="success" size="sm" dot>
                Current Position
              </Badge>
            )}
          </div>
        )}

        <div className="flex items-start gap-4">
          <CompanyLogo
            company={experience.company}
            logo={experience.companyLogo}
          />

          <div className="min-w-0 flex-1 space-y-2">
            <h3 className="font-heading text-xl font-semibold wrap-break-word text-foreground sm:text-2xl">
              {experience.designation}
            </h3>

            {companyWebsite ? (
              <a
                href={companyWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-accent hover:underline"
              >
                <span className="wrap-break-word">{experience.company}</span>

                <ExternalLink
                  size={14}
                  className="shrink-0"
                  aria-hidden="true"
                />
              </a>
            ) : (
              <p className="font-medium wrap-break-word text-accent">
                {experience.company}
              </p>
            )}
          </div>
        </div>

        <ExperienceMetadata experience={experience} />
      </header>

      <Divider />

      {experience.description && (
        <p className="text-base leading-relaxed text-secondary">
          {experience.description}
        </p>
      )}

      <ExperienceResponsibilities
        responsibilities={experience.responsibilities}
      />

      <ExperienceAchievements achievements={experience.achievements ?? []} />

      <ExperienceTechnologies technologyIds={experience.technologyIds} />

      <ExperienceRelatedProjects
        projectIds={experience.relatedProjectIds ?? []}
      />
    </Card>
  );
}
