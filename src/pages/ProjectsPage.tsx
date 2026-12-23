import { useMemo } from "react";

import { AnimatedReveal, PageTransition } from "@/components/animation";
import { Section } from "@/components/layout";
import {
  ProjectEmptyState,
  ProjectFilterEmptyState,
  ProjectFilters,
  ProjectGrid,
  ProjectResultsSummary,
  ProjectsPageHeader,
} from "@/components/projects";

import { siteConfig } from "@/data/siteConfig";
import { useProjectFilters } from "@/hooks/useProjectFilters";

import { getAllProjects, getProjectFilterLabel } from "@/utils/projectUtils";

export default function ProjectsPage() {
  const projects = useMemo(() => getAllProjects(), []);

  const filtersEnabled = siteConfig.features.projectFilters;

  const {
    activeFilter,
    filterOptions,
    filteredProjects,
    totalCount,
    filteredCount,
    hasActiveFilter,
    selectFilter,
    resetFilters,
  } = useProjectFilters(projects);

  const visibleProjects = filtersEnabled ? filteredProjects : projects;
  const visibleCount = filtersEnabled ? filteredCount : totalCount;

  return (
    <PageTransition>
      <Section variant="default" aria-labelledby="projects-page-heading">
        <div className="space-y-10 lg:space-y-12">
          <ProjectsPageHeader />

          <div className="border-t border-border pt-8">
            {totalCount === 0 ? (
              <AnimatedReveal direction="up" trigger="mount">
                <ProjectEmptyState />
              </AnimatedReveal>
            ) : (
              <div className="space-y-6">
                {filtersEnabled && (
                  <ProjectFilters
                    options={filterOptions}
                    activeFilter={activeFilter}
                    onFilterChange={selectFilter}
                  />
                )}

                <ProjectResultsSummary
                  filteredCount={visibleCount}
                  totalCount={totalCount}
                  hasActiveFilter={filtersEnabled && hasActiveFilter}
                  onReset={resetFilters}
                />

                <div className="relative">
                  <ProjectGrid projects={visibleProjects} />

                  {visibleProjects.length === 0 && (
                    <ProjectFilterEmptyState
                      categoryLabel={getProjectFilterLabel(activeFilter)}
                      onReset={resetFilters}
                    />
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </Section>
    </PageTransition>
  );
}
