import type { Technology } from "@/types";
import { technologies } from "@/data/technologies";

const technologyMap = new Map<string, Technology>(
  technologies.map((technology) => [technology.id, technology]),
);

export function getTechnologyById(id: string): Technology | undefined {
  return technologyMap.get(id);
}

export function getTechnologiesByIds(ids: readonly string[]): Technology[] {
  return ids
    .map(getTechnologyById)
    .filter((technology): technology is Technology => technology !== undefined);
}

export function hasTechnology(id: string): boolean {
  return technologyMap.has(id);
}

export function getTechnologyCount(): number {
  return technologies.length;
}
