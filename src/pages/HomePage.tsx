import { Section, SectionTitle } from "@/components/layout";
import { Card, Badge, NavigationLink } from "@/components/common";
import { profile } from "@/data/profile";

const sections = [
  { id: "about", title: "Behind the work.", eyebrow: "About Me" },
  { id: "projects", title: "Featured Projects.", eyebrow: "Selected Work" },
  { id: "skills", title: "My Technical Toolkit.", eyebrow: "Technical Skills" },
  {
    id: "experience",
    title: "Professional Experience.",
    eyebrow: "Career Journey",
  },
  { id: "contact", title: "Let's Build Something.", eyebrow: "Contact" },
] as const;

export default function HomePage() {
  return (
    <>
      <Section
        id="home"
        spacing="none"
        className="flex min-h-[calc(100svh-var(--navbar-height))] items-center"
      >
        <div className="space-y-6 py-16">
          <Badge variant="primary">PORTFOLIO DEVELOPMENT</Badge>

          <p className="text-secondary">Hello, I'm</p>

          <h1 className="text-5xl font-bold sm:text-6xl lg:text-7xl">
            {profile.displayName}
            <span className="text-accent">.</span>
          </h1>

          <h2 className="text-2xl text-accent">{profile.designation}</h2>

          <p className="max-w-2xl text-secondary">{profile.introduction}</p>

          <div className="flex flex-wrap gap-4">
            <NavigationLink
              target={{ type: "section", sectionId: "projects" }}
              className="inline-flex min-h-12 items-center rounded-button bg-primary-hover px-6 font-medium text-white"
            >
              View My Work
            </NavigationLink>

            <NavigationLink
              target={{ type: "section", sectionId: "contact" }}
              className="inline-flex min-h-12 items-center rounded-button border border-primary px-6 font-medium text-accent"
            >
              Contact Me
            </NavigationLink>
          </div>
        </div>
      </Section>

      {sections.map(({ id, title, eyebrow }, index) => (
        <Section
          key={id}
          id={id}
          variant={index % 2 === 0 ? "surface" : "default"}
        >
          <SectionTitle title={title} eyebrow={eyebrow} number={index + 1} />

          <Card className="space-y-4">
            <p className="text-secondary">
              This section will be implemented in an upcoming development step.
            </p>

            {id === "projects" && (
              <NavigationLink
                target={{ type: "route", path: "/projects" }}
                className="inline-flex font-medium text-accent hover:underline"
              >
                Explore All Projects
              </NavigationLink>
            )}
          </Card>
        </Section>
      ))}
    </>
  );
}
