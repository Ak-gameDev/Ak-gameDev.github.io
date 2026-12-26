import { TechnologyTag } from "@/components/common";

import { getTechnologiesByIds } from "@/utils/technologyUtils";
import { cn } from "@/utils/cn";

interface ProjectTechnologiesProps {
  technologyIds: string[];
  maxVisible?: number;
  className?: string;
}

export function ProjectTechnologies({
  technologyIds,
  maxVisible = 5,
  className,
}: ProjectTechnologiesProps) {
  const technologies = getTechnologiesByIds(technologyIds);

  const visibleTechnologies = technologies.slice(0, Math.max(0, maxVisible));
  const remainingCount = technologies.length - visibleTechnologies.length;

  if (technologies.length === 0) {
    return null;
  }

  return (
    <ul
      aria-label="Project technologies"
      className={cn("flex flex-wrap items-center gap-2", className)}
    >
      {visibleTechnologies.map((technology) => (
        <li key={technology.id}>
          <TechnologyTag name={technology.name} size="sm" />
        </li>
      ))}

      {remainingCount > 0 && (
        <li
          className="inline-flex items-center rounded-button border border-border bg-surface-elevated px-2.5 py-1 text-xs font-medium text-secondary"
          title={technologies
            .slice(visibleTechnologies.length)
            .map((technology) => technology.name)
            .join(", ")}
          aria-label={`${remainingCount} additional technologies`}
        >
          +{remainingCount}
        </li>
      )}
    </ul>
  );
}
