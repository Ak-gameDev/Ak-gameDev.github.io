import { skills } from "@/data/skills";

import type { SkillCategory, Technology } from "@/types";

import { getTechnologiesByIds } from "@/utils/technologyUtils";

export function getAllSkillCategories(): SkillCategory[] {
  return [...skills].sort(
    (first, second) =>
      (first.displayOrder ?? Number.MAX_SAFE_INTEGER) -
      (second.displayOrder ?? Number.MAX_SAFE_INTEGER),
  );
}

export function getSkillCategoryById(id: string): SkillCategory | undefined {
  return skills.find((category) => category.id === id);
}

export function getFeaturedSkillCategories(): SkillCategory[] {
  return getAllSkillCategories().filter((category) => category.featured);
}

export function getSupportingSkillCategories(): SkillCategory[] {
  return getAllSkillCategories().filter((category) => !category.featured);
}

export function getSkillTechnologies(category: SkillCategory): Technology[] {
  return getTechnologiesByIds([...new Set(category.technologyIds)]);
}

export function getSkillCategoryCount(): number {
  return skills.length;
}

export function getUniqueSkillTechnologyCount(): number {
  const technologyIds = skills.flatMap((category) => category.technologyIds);

  return getTechnologiesByIds([...new Set(technologyIds)]).length;
}
