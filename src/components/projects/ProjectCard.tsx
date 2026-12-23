import { ArrowUpRight } from "lucide-react";

import { Badge, Card, NavigationLink } from "@/components/common";

import type { Project } from "@/types";

import { getProjectCategoryLabel } from "@/utils/projectUtils";
import { cn } from "@/utils/cn";

import { ProjectMedia } from "./ProjectMedia";
import { ProjectTechnologies } from "./ProjectTechnologies";

interface ProjectCardProps {
  project: Project;
  variant?: "featured" | "standard";
  className?: string;
}

export function ProjectCard({
  project,
  variant = "standard",
  className,
}: ProjectCardProps) {
  const isFeatured = variant === "featured";

  return (
    <article className={cn("h-full min-w-0", className)}>
      <Card
        padding="none"
        hoverable
        className="group flex h-full flex-col overflow-hidden"
      >
        <div className="relative">
          <ProjectMedia
            image={project.thumbnail}
            title={project.title}
            hasVideo={Boolean(project.videos?.length)}
          />

          {isFeatured && (
            <div className="absolute top-4 left-4">
              <Badge
                variant="primary"
                size="md"
                className="border border-primary/40 bg-background/90 text-accent backdrop-blur-md"
              >
                Featured
              </Badge>
            </div>
          )}
        </div>

        <div
          className={cn(
            "flex flex-1 flex-col gap-4 p-6",
            isFeatured && "lg:p-8",
          )}
        >
          <p className="text-xs font-medium tracking-wider text-accent uppercase">
            {getProjectCategoryLabel(project.category)}
          </p>

          <h3
            className={cn(
              "font-heading font-semibold text-foreground transition-colors duration-250 group-hover:text-accent",
              isFeatured ? "text-2xl lg:text-3xl" : "text-xl lg:text-2xl",
            )}
          >
            {project.title}
          </h3>

          <p className="text-base leading-relaxed text-secondary">
            {project.shortDescription}
          </p>

          <ProjectTechnologies
            technologyIds={project.technologyIds}
            maxVisible={isFeatured ? 8 : 5}
          />

          <div className="mt-auto border-t border-border pt-4">
            <NavigationLink
              target={{ type: "route", path: `/projects/${project.slug}` }}
              ariaLabel={`View case study for ${project.title}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-button text-sm font-medium text-accent transition-colors duration-200 hover:text-foreground"
            >
              View Case Study
              <ArrowUpRight
                size={18}
                aria-hidden="true"
                className="transition-transform duration-250 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              />
            </NavigationLink>
          </div>
        </div>
      </Card>
    </article>
  );
}
