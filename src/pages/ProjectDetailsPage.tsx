import { useParams } from "react-router-dom";

import { Section, SectionTitle } from "@/components/layout";
import { Card, NavigationLink } from "@/components/common";
import { getProjectBySlug } from "@/utils/projectUtils";

import NotFoundPage from "./NotFoundPage";

export default function ProjectDetailsPage() {
  const { slug } = useParams<{ slug: string }>();

  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <Section>
      <NavigationLink
        target={{ type: "route", path: "/projects" }}
        className="mb-8 inline-flex text-accent hover:underline"
      >
        Back to All Projects
      </NavigationLink>

      <SectionTitle
        title={project.title}
        description={project.shortDescription}
        eyebrow="Project Case Study"
      />

      <Card className="space-y-4">
        <h2 className="text-2xl">Project Overview</h2>

        {project.overview.map((paragraph, index) => (
          <p key={index} className="text-secondary">
            {paragraph}
          </p>
        ))}
      </Card>
    </Section>
  );
}
