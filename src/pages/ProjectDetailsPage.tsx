import { useParams } from "react-router-dom";
import { CheckCircle, Trophy } from "lucide-react";

import { AnimatedReveal, PageTransition } from "@/components/animation";
import { Card } from "@/components/common";
import { Section } from "@/components/layout";

import {
  CaseStudySection,
  ProjectChallenges,
  ProjectDetailsHeader,
  ProjectExternalLinks,
  ProjectFeatures,
  ProjectGallery,
  ProjectMedia,
  ProjectMetadata,
  ProjectNavigation,
  ProjectVideos,
} from "@/components/projects";

import { siteConfig } from "@/data/siteConfig";

import { getProjectBySlug } from "@/utils/projectUtils";

import NotFoundPage from "./NotFoundPage";

export default function ProjectDetailsPage() {
  const { slug } = useParams<{ slug: string }>();

  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project || !siteConfig.features.projectDetails) {
    return <NotFoundPage />;
  }

  return (
    <PageTransition key={project.id}>
      <Section variant="default" aria-labelledby="project-details-heading">
        <div className="space-y-12 lg:space-y-16">
          <ProjectDetailsHeader project={project} />

          <AnimatedReveal direction="up" trigger="mount">
            <div className="overflow-hidden rounded-card border border-border shadow-card">
              <ProjectMedia
                image={project.coverImage ?? project.thumbnail}
                title={project.title}
                priority
              />
            </div>
          </AnimatedReveal>

          <AnimatedReveal direction="up">
            <ProjectMetadata project={project} />
          </AnimatedReveal>

          {project.overview.length > 0 && (
            <CaseStudySection id="project-overview" title="Project Overview">
              <div className="max-w-4xl space-y-5">
                {project.overview.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-base leading-relaxed text-secondary lg:text-lg"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </CaseStudySection>
          )}

          {project.responsibilities.length > 0 && (
            <CaseStudySection
              id="project-contributions"
              title="My Contributions"
            >
              <Card padding="lg">
                <ul className="space-y-5">
                  {project.responsibilities.map((responsibility, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle
                        size={20}
                        className="mt-1 shrink-0 text-accent"
                        aria-hidden="true"
                      />

                      <p className="leading-relaxed text-secondary">
                        {responsibility}
                      </p>
                    </li>
                  ))}
                </ul>
              </Card>
            </CaseStudySection>
          )}

          <ProjectFeatures features={project.features ?? []} />

          <ProjectChallenges challenges={project.challenges ?? []} />

          {Boolean(project.achievements?.length) && (
            <CaseStudySection
              id="project-achievements"
              title="Results & Achievements"
            >
              <Card padding="lg" className="border-success/20">
                <ul className="space-y-5">
                  {project.achievements?.map((achievement, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Trophy
                        size={20}
                        className="mt-1 shrink-0 text-success"
                        aria-hidden="true"
                      />

                      <p className="leading-relaxed text-secondary">
                        {achievement}
                      </p>
                    </li>
                  ))}
                </ul>
              </Card>
            </CaseStudySection>
          )}

          <ProjectGallery images={project.screenshots ?? []} />

          <ProjectVideos videos={project.videos ?? []} />

          <ProjectExternalLinks links={project.links ?? []} />

          <ProjectNavigation slug={project.slug} />
        </div>
      </Section>
    </PageTransition>
  );
}
