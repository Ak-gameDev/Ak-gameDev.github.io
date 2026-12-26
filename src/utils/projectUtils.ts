import { projects } from "@/data/projects";
import { siteConfig } from "@/data/siteConfig";

import type {
  Project,
  ProjectCategory,
  ProjectFilter,
  ProjectFilterOption,
} from "@/types";

function compareProjects(first: Project, second: Project): number {
  return (
    (first.displayOrder ?? Number.MAX_SAFE_INTEGER) -
    (second.displayOrder ?? Number.MAX_SAFE_INTEGER)
  );
}

export function getAllProjects(): Project[] {
  return [...projects].sort(compareProjects);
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
  return projects
    .filter((project) => project.featured)
    .sort((first, second) => {
      const difference =
        (first.featuredOrder ?? Number.MAX_SAFE_INTEGER) -
        (second.featuredOrder ?? Number.MAX_SAFE_INTEGER);

      return difference || compareProjects(first, second);
    })
    .slice(0, Math.max(0, limit));
}

export function getProjectsByCategory(category: ProjectCategory): Project[] {
  return getAllProjects().filter((project) => project.category === category);
}

export function getProjectCategories(): ProjectCategory[] {
  return [...new Set(getAllProjects().map((project) => project.category))];
}

export function getAdjacentProjects(slug: string): {
  previous: Project | undefined;
  next: Project | undefined;
} {
  const sortedProjects = getAllProjects();
  const index = sortedProjects.findIndex((project) => project.slug === slug);

  if (index === -1) {
    return { previous: undefined, next: undefined };
  }

  return {
    previous: sortedProjects[index - 1],
    next: sortedProjects[index + 1],
  };
}

export function getProjectCategoryLabel(category: ProjectCategory): string {
  const labels: Record<ProjectCategory, string> = {
    professional: "Professional Project",
    personal: "Personal Project",
    tool: "Developer Tool",
    "open-source": "Open Source",
    prototype: "Prototype",
  };

  return labels[category];
}

const projectCategoryOrder: readonly ProjectCategory[] = [
  "professional",
  "personal",
  "tool",
  "open-source",
  "prototype",
];

const projectFilterLabels: Record<ProjectFilter, string> = {
  all: "All",
  professional: "Professional",
  personal: "Personal",
  tool: "Developer Tools",
  "open-source": "Open Source",
  prototype: "Prototypes",
};

export function getProjectFilterLabel(filter: ProjectFilter): string {
  return projectFilterLabels[filter];
}

export function isProjectFilter(value: string | null): value is ProjectFilter {
  return (
    value === "all" ||
    projectCategoryOrder.some((category) => category === value)
  );
}

export function filterProjects(
  projectList: readonly Project[],
  filter: ProjectFilter,
): Project[] {
  if (filter === "all") {
    return [...projectList];
  }

  return projectList.filter((project) => project.category === filter);
}

export function getProjectFilterOptions(
  projectList: readonly Project[],
): ProjectFilterOption[] {
  const options: ProjectFilterOption[] = [
    {
      value: "all",
      label: getProjectFilterLabel("all"),
      count: projectList.length,
    },
  ];

  projectCategoryOrder.forEach((category) => {
    const count = projectList.filter(
      (project) => project.category === category,
    ).length;

    if (count > 0) {
      options.push({
        value: category,
        label: getProjectFilterLabel(category),
        count,
      });
    }
  });

  return options;
}
