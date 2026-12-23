import { Section, SectionTitle } from "@/components/layout";
import { Card } from "@/components/common";

import {
  HeroSection,
  AboutSection,
  FeaturedProjectsSection,
  SkillsSection,
  ExperienceSection,
} from "@/components/sections";

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <AboutSection />

      <FeaturedProjectsSection />

      <SkillsSection />

      <ExperienceSection />

      <Section id="contact" variant="default">
        <SectionTitle
          number={5}
          eyebrow="Contact"
          title="Let's Build Something"
          accent="."
        />

        <Card>
          <p className="text-secondary">
            This section will be implemented in an upcoming development step.
          </p>
        </Card>
      </Section>
    </>
  );
}
