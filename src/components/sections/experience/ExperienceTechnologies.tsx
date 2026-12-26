import { TechnologyIcon, TechnologyTag } from "@/components/common";

import { getTechnologiesByIds } from "@/utils/technologyUtils";

interface ExperienceTechnologiesProps {
  technologyIds: readonly string[];
}

export function ExperienceTechnologies({
  technologyIds,
}: ExperienceTechnologiesProps) {
  const technologies = getTechnologiesByIds([...new Set(technologyIds)]);

  if (technologies.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <h4 className="font-heading text-base font-semibold text-foreground">
        Technologies & Tools
      </h4>

      <ul className="flex flex-wrap gap-2">
        {technologies.map((technology) => (
          <li key={technology.id} className="min-w-0 max-w-full">
            <TechnologyTag
              name={technology.name}
              icon={<TechnologyIcon technology={technology} size={16} />}
              size="md"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
