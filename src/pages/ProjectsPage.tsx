import { Section, SectionTitle } from "@/components/layout";
import { Card, NavigationLink } from "@/components/common";
import { getAllProjects } from "@/utils/projectUtils";

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <Section>
      <SectionTitle
        title="All Projects."
        eyebrow="Portfolio"
        description="Explore my professional projects, personal work and development experiments."
      />

      {projects.length === 0 ? (
        <Card className="space-y-4 text-center">
          <h2 className="text-2xl">Projects Coming Soon</h2>

          <p className="text-secondary">
            Project case studies are currently being prepared.
          </p>

          <NavigationLink
            target={{ type: "section", sectionId: "home" }}
            className="inline-flex text-accent hover:underline"
          >
            Return to Homepage
          </NavigationLink>
        </Card>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.id} className="space-y-4">
              <h2 className="text-xl">{project.title}</h2>

              <p className="text-secondary">{project.shortDescription}</p>

              <NavigationLink
                target={{ type: "route", path: `/projects/${project.slug}` }}
                className="inline-flex text-accent hover:underline"
              >
                View Project
              </NavigationLink>
            </Card>
          ))}
        </div>
      )}
    </Section>
  );
}
