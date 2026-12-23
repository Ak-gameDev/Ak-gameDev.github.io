import { AnimatedReveal } from "@/components/animation";
import { Section, SectionTitle } from "@/components/layout";
import { ResumeLink } from "@/components/layout/navigation";

import { profile } from "@/data/profile";

import { getAllExperience } from "@/utils/experienceUtils";

import { ExperienceTimeline } from "./ExperienceTimeline";

export function ExperienceSection() {
  const experiences = getAllExperience();

  if (experiences.length === 0) {
    return null;
  }

  return (
    <Section
      id="experience"
      variant="surface"
      aria-labelledby="experience-heading"
    >
      <AnimatedReveal direction="up">
        <SectionTitle
          number={4}
          eyebrow="Career Journey"
          title="Professional Experience"
          accent="."
          description="My professional journey, technical contributions and growth as a developer."
          headingId="experience-heading"
        />
      </AnimatedReveal>

      <ExperienceTimeline experiences={experiences} />

      {profile.resumePath && (
        <AnimatedReveal direction="up">
          <div className="mt-12 flex flex-col items-center gap-5 border-t border-border pt-10 text-center lg:mt-16">
            <p className="max-w-lg text-sm leading-relaxed text-secondary sm:text-base">
              Explore my complete professional background, technical expertise
              and career history.
            </p>

            <ResumeLink variant="primary" size="lg" label="Download Resume" />
          </div>
        </AnimatedReveal>
      )}
    </Section>
  );
}
