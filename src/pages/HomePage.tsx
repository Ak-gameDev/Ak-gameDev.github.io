import { Section, SectionTitle } from "@/components/layout";
import { Card, NavigationLink } from "@/components/common";
import { HeroSection } from "@/components/sections";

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
      <HeroSection />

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
