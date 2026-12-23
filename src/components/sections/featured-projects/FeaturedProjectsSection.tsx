import { ArrowRight } from "lucide-react";

import { AnimatedReveal } from "@/components/animation";
import { NavigationLink } from "@/components/common";
import { Section, SectionTitle } from "@/components/layout";
import { ProjectCard, ProjectEmptyState } from "@/components/projects";

import { getAllProjects, getFeaturedProjects } from "@/utils/projectUtils";
import { cn } from "@/utils/cn";

export function FeaturedProjectsSection() {
  const featuredProjects = getFeaturedProjects();
  const hasProjects = getAllProjects().length > 0;

  const [primaryProject, ...secondaryProjects] = featuredProjects;

  return (
    <Section
      id="projects"
      variant="surface"
      aria-labelledby="featured-projects-heading"
    >
      <AnimatedReveal direction="up">
        <SectionTitle
          number={2}
          eyebrow="Selected Work"
          title="Featured Projects"
          accent="."
          description="A selection of my game development and engineering work, highlighting technical challenges, solutions and professional contributions."
          headingId="featured-projects-heading"
        />
      </AnimatedReveal>

      {primaryProject ? (
        <div className="space-y-6">
          <AnimatedReveal direction="up">
            <ProjectCard project={primaryProject} variant="featured" />
          </AnimatedReveal>

          {secondaryProjects.length > 0 && (
            <div
              className={cn(
                "grid gap-6",
                secondaryProjects.length > 1 && "md:grid-cols-2",
              )}
            >
              {secondaryProjects.map((project, index) => (
                <AnimatedReveal
                  key={project.id}
                  direction="up"
                  delay={index * 0.1}
                  className="h-full"
                >
                  <ProjectCard project={project} />
                </AnimatedReveal>
              ))}
            </div>
          )}
        </div>
      ) : (
        <AnimatedReveal direction="up">
          {hasProjects ? (
            <ProjectEmptyState
              title="Explore My Projects"
              description="Discover my development projects and technical contributions in the complete project collection."
              actionLabel="View All Projects"
              actionTarget={{ type: "route", path: "/projects" }}
            />
          ) : (
            <ProjectEmptyState />
          )}
        </AnimatedReveal>
      )}

      {primaryProject && (
        <AnimatedReveal direction="up" delay={0.1}>
          <div className="mt-10 flex justify-center lg:mt-12">
            <NavigationLink
              target={{ type: "route", path: "/projects" }}
              className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-button border border-primary px-6 text-base font-medium text-accent transition-colors duration-200 hover:bg-primary/10"
            >
              Explore All Projects
              <ArrowRight
                size={20}
                aria-hidden="true"
                className="transition-transform duration-250 motion-safe:group-hover:translate-x-1"
              />
            </NavigationLink>
          </div>
        </AnimatedReveal>
      )}
    </Section>
  );
}
