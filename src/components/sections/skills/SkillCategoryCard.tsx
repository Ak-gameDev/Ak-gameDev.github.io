import {
  Card,
  DynamicIcon,
  TechnologyIcon,
  TechnologyTag,
} from "@/components/common";

import type { SkillCategory } from "@/types";

import { getSkillTechnologies } from "@/utils/skillUtils";

interface SkillCategoryCardProps {
  category: SkillCategory;
}

export function SkillCategoryCard({ category }: SkillCategoryCardProps) {
  const technologies = getSkillTechnologies(category);

  if (technologies.length === 0) {
    return null;
  }

  return (
    <Card padding="lg" hoverable className="group flex h-full flex-col gap-5">
      <div className="flex size-12 items-center justify-center rounded-button border border-primary/20 bg-primary/10 text-accent transition-colors duration-250 group-hover:border-primary/50 group-hover:bg-primary/20">
        <DynamicIcon iconKey={category.iconKey ?? "code"} size={26} />
      </div>

      <div className="space-y-3">
        <h3 className="font-heading text-xl font-semibold text-foreground">
          {category.title}
        </h3>

        {category.description && (
          <p className="text-sm leading-relaxed text-secondary">
            {category.description}
          </p>
        )}
      </div>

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
    </Card>
  );
}
