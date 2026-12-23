import { ArrowUpRight, FolderOpen } from "lucide-react";

import { NavigationLink } from "@/components/common";

import { siteConfig } from "@/data/siteConfig";

import { getProjectById } from "@/utils/projectUtils";

interface ExperienceRelatedProjectsProps {
  projectIds: readonly string[];
}

export function ExperienceRelatedProjects({
  projectIds,
}: ExperienceRelatedProjectsProps) {
  const projects = [...new Set(projectIds)].flatMap((id) => {
    const project = getProjectById(id);

    return project ? [project] : [];
  });

  if (!siteConfig.features.projectDetails || projects.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <h4 className="font-heading text-base font-semibold text-foreground">
        Related Projects
      </h4>

      <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.id} className="min-w-0">
            <NavigationLink
              target={{ type: "route", path: `/projects/${project.slug}` }}
              className="group flex h-full min-h-20 items-center gap-3 rounded-button border border-border bg-surface-elevated/50 p-4 transition-colors duration-250 hover:border-primary"
            >
              <FolderOpen
                size={22}
                className="shrink-0 text-accent"
                aria-hidden="true"
              />

              <div className="min-w-0 flex-1 space-y-1">
                <p className="text-sm font-medium wrap-break-word text-foreground group-hover:text-accent">
                  {project.title}
                </p>

                <p className="text-xs text-secondary">View case study</p>
              </div>

              <ArrowUpRight
                size={18}
                className="shrink-0 text-accent transition-transform duration-250 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </NavigationLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
