import { ArrowLeft } from "lucide-react";

import { AnimatedReveal } from "@/components/animation";
import { NavigationLink } from "@/components/common";

import type { Project } from "@/types";

import { getProjectCategoryLabel } from "@/utils/projectUtils";

import { ProjectTechnologies } from "../ProjectTechnologies";
import { ShareProjectButton } from "./ShareProjectButton";

interface ProjectDetailsHeaderProps {
  project: Project;
}

export function ProjectDetailsHeader({ project }: ProjectDetailsHeaderProps) {
  return (
    <AnimatedReveal direction="up" trigger="mount">
      <header className="space-y-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <NavigationLink
            target={{ type: "route", path: "/projects" }}
            className="group inline-flex min-h-11 items-center gap-2 rounded-button text-sm font-medium text-secondary transition-colors duration-200 hover:text-accent"
          >
            <ArrowLeft
              size={18}
              aria-hidden="true"
              className="transition-transform duration-200 motion-safe:group-hover:-translate-x-1"
            />
            All Projects
          </NavigationLink>

          <ShareProjectButton
            title={project.title}
            description={project.shortDescription}
          />
        </div>

        <div className="max-w-4xl space-y-5">
          <p className="text-xs font-semibold tracking-widest text-accent uppercase">
            {getProjectCategoryLabel(project.category)}
          </p>

          <h1
            id="project-details-heading"
            className="font-heading text-4xl leading-tight font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            {project.title}
          </h1>

          <p className="max-w-3xl text-base leading-relaxed text-secondary lg:text-lg">
            {project.shortDescription}
          </p>

          <ProjectTechnologies
            technologyIds={project.technologyIds}
            maxVisible={Number.MAX_SAFE_INTEGER}
          />
        </div>
      </header>
    </AnimatedReveal>
  );
}
