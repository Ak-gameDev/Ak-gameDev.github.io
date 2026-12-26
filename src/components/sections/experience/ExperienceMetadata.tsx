import { Briefcase, CalendarDays, MapPin, Monitor } from "lucide-react";

import type { Experience } from "@/types";

import {
  formatDateRange,
  formatDuration,
  getDurationInMonths,
} from "@/utils/dateUtils";
import {
  getEmploymentTypeLabel,
  getWorkModeLabel,
} from "@/utils/experienceUtils";

interface ExperienceMetadataProps {
  experience: Experience;
}

export function ExperienceMetadata({ experience }: ExperienceMetadataProps) {
  const dateRange = formatDateRange(
    experience.period.startDate,
    experience.period.endDate,
  );
  const durationInMonths = getDurationInMonths(
    experience.period.startDate,
    experience.period.endDate,
  );
  const duration = formatDuration(durationInMonths);

  return (
    <ul
      aria-label="Employment details"
      className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-secondary"
    >
      <li className="flex flex-wrap items-center gap-2">
        <CalendarDays
          size={16}
          className="shrink-0 text-accent"
          aria-hidden="true"
        />

        <span>{dateRange}</span>

        <span aria-hidden="true" className="text-muted">
          •
        </span>

        <span>{duration}</span>
      </li>

      {experience.location && (
        <li className="flex items-center gap-2">
          <MapPin
            size={16}
            className="shrink-0 text-accent"
            aria-hidden="true"
          />

          <span>{experience.location}</span>
        </li>
      )}

      {experience.employmentType && (
        <li className="flex items-center gap-2">
          <Briefcase
            size={16}
            className="shrink-0 text-accent"
            aria-hidden="true"
          />

          <span>{getEmploymentTypeLabel(experience.employmentType)}</span>
        </li>
      )}

      {experience.workMode && (
        <li className="flex items-center gap-2">
          <Monitor
            size={16}
            className="shrink-0 text-accent"
            aria-hidden="true"
          />

          <span>{getWorkModeLabel(experience.workMode)}</span>
        </li>
      )}
    </ul>
  );
}
