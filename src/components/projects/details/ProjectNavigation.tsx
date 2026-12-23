import { ArrowLeft, ArrowRight, LayoutGrid } from "lucide-react";

import { NavigationLink } from "@/components/common";

import { getAdjacentProjects } from "@/utils/projectUtils";

interface ProjectNavigationProps {
  slug: string;
}

export function ProjectNavigation({ slug }: ProjectNavigationProps) {
  const { previous, next } = getAdjacentProjects(slug);

  return (
    <nav
      aria-label="Project navigation"
      className="space-y-8 border-t border-border pt-10"
    >
      {(previous || next) && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {previous && (
            <NavigationLink
              target={{ type: "route", path: `/projects/${previous.slug}` }}
              className="group flex min-h-28 items-center gap-4 rounded-card border border-border bg-surface p-5 transition-colors duration-200 hover:border-primary"
            >
              <ArrowLeft
                size={24}
                className="shrink-0 text-accent transition-transform duration-250 motion-safe:group-hover:-translate-x-1"
                aria-hidden="true"
              />

              <div className="min-w-0 space-y-2">
                <p className="text-xs font-medium text-secondary">
                  Previous Project
                </p>

                <p className="font-heading text-lg font-semibold wrap-break-word text-foreground group-hover:text-accent">
                  {previous.title}
                </p>
              </div>
            </NavigationLink>
          )}

          {next && (
            <NavigationLink
              target={{ type: "route", path: `/projects/${next.slug}` }}
              className="group flex min-h-28 items-center justify-end gap-4 rounded-card border border-border bg-surface p-5 text-right transition-colors duration-200 hover:border-primary sm:col-start-2"
            >
              <div className="min-w-0 space-y-2">
                <p className="text-xs font-medium text-secondary">
                  Next Project
                </p>

                <p className="font-heading text-lg font-semibold wrap-break-word text-foreground group-hover:text-accent">
                  {next.title}
                </p>
              </div>

              <ArrowRight
                size={24}
                className="shrink-0 text-accent transition-transform duration-250 motion-safe:group-hover:translate-x-1"
                aria-hidden="true"
              />
            </NavigationLink>
          )}
        </div>
      )}

      <div className="flex justify-center">
        <NavigationLink
          target={{ type: "route", path: "/projects" }}
          className="inline-flex min-h-12 items-center justify-center gap-3 rounded-button border border-primary px-6 text-sm font-medium text-accent transition-colors hover:bg-primary/10"
        >
          <LayoutGrid size={18} aria-hidden="true" />
          Explore All Projects
        </NavigationLink>
      </div>
    </nav>
  );
}
