import type { Project } from "@/types";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/siteConfig";

export function getAllProjects(): Project[] {
  return [...projects];
}

export function getProjectById(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(
  limit: number = siteConfig.featuredProjectLimit,
): Project[] {
  return projects.filter((project) => project.featured).slice(0, limit);
}

export function getProjectsByCategory(
  category: Project["category"],
): Project[] {
  return projects.filter((project) => project.category === category);
}

export function getProjectCategories(): Project["category"][] {
  return [...new Set(projects.map((project) => project.category))];
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);

  if (index === -1) {
    return {
      previous: undefined,
      next: undefined,
    };
  }

  return {
    previous: projects[index - 1],
    next: projects[index + 1],
  };
}
