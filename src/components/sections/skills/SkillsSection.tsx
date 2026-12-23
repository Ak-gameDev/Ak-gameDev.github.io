import { BookOpen } from "lucide-react";

import {
  AnimatedReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animation";
import { Section, SectionTitle } from "@/components/layout";

import {
  getFeaturedSkillCategories,
  getSupportingSkillCategories,
  getSkillTechnologies,
} from "@/utils/skillUtils";

import { CoreExpertiseCard } from "./CoreExpertiseCard";
import { SkillCategoryCard } from "./SkillCategoryCard";

export function SkillsSection() {
  const featuredCategories = getFeaturedSkillCategories().filter(
    (category) => getSkillTechnologies(category).length > 0,
  );
  const supportingCategories = getSupportingSkillCategories().filter(
    (category) => getSkillTechnologies(category).length > 0,
  );

  const hasFeaturedCategories = featuredCategories.length > 0;
  const hasSupportingCategories = supportingCategories.length > 0;

  if (!hasFeaturedCategories && !hasSupportingCategories) {
    return null;
  }

  return (
    <Section id="skills" variant="default" aria-labelledby="skills-heading">
      <AnimatedReveal direction="up">
        <SectionTitle
          number={3}
          eyebrow="Technical Skills"
          title="My Technical Toolkit"
          accent="."
          description="Technologies, tools and engineering practices behind my work."
          headingId="skills-heading"
        />
      </AnimatedReveal>

      <div className="space-y-6">
        {hasFeaturedCategories && (
          <div className="space-y-6">
            {featuredCategories.map((category, index) => (
              <AnimatedReveal
                key={category.id}
                direction="up"
                delay={Math.min(index * 0.08, 0.32)}
              >
                <CoreExpertiseCard category={category} />
              </AnimatedReveal>
            ))}
          </div>
        )}

        {hasSupportingCategories && (
          <StaggerContainer
            stagger={0.08}
            className="grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {supportingCategories.map((category) => (
              <StaggerItem key={category.id} direction="up" className="h-full">
                <SkillCategoryCard category={category} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </div>

      <AnimatedReveal direction="fade" delay={0.1}>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-center lg:mt-12">
          <BookOpen
            size={20}
            className="shrink-0 text-accent"
            aria-hidden="true"
          />

          <p className="text-sm font-medium text-secondary sm:text-base">
            Always learning. Always improving.
          </p>
        </div>
      </AnimatedReveal>
    </Section>
  );
}
