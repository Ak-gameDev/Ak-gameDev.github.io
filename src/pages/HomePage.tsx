import { Section, SectionTitle } from "@/components/layout";
import { Card } from "@/components/common";

import {
  HeroSection,
  AboutSection,
  FeaturedProjectsSection,
  SkillsSection,
} from "@/components/sections";

const sections = [
  {
    id: "experience",
    title: "Professional Experience.",
    eyebrow: "Career Journey",
    number: 4,
  },
  {
    id: "contact",
    title: "Let's Build Something.",
    eyebrow: "Contact",
    number: 5,
  },
] as const;

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <AboutSection />

      <FeaturedProjectsSection />

      <SkillsSection />

      {sections.map((section) => (
        <Section
          key={section.id}
          id={section.id}
          variant={section.id === "experience" ? "surface" : "default"}
        >
          <SectionTitle
            title={section.title}
            eyebrow={section.eyebrow}
            number={section.number}
          />

          <Card>
            <p className="text-secondary">
              This section will be implemented in an upcoming development step.
            </p>
          </Card>
        </Section>
      ))}
    </>
  );
}
