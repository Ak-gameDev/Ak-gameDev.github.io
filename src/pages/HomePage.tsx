import { Section, SectionTitle } from "@/components/layout";
import { Card } from "@/components/common";
import {
  HeroSection,
  AboutSection,
  FeaturedProjectsSection,
} from "@/components/sections";

const sections = [
  {
    id: "skills",
    title: "My Technical Toolkit.",
    eyebrow: "Technical Skills",
    number: 3,
  },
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

      {sections.map(({ id, title, eyebrow, number }, index) => (
        <Section
          key={id}
          id={id}
          variant={index % 2 === 0 ? "default" : "surface"}
        >
          <SectionTitle title={title} eyebrow={eyebrow} number={number} />

          <Card className="space-y-4">
            <p className="text-secondary">
              This section will be implemented in an upcoming development step.
            </p>
          </Card>
        </Section>
      ))}
    </>
  );
}
