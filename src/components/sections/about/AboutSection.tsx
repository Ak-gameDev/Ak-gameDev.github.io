import {
  AnimatedReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animation";
import { Section, SectionTitle } from "@/components/layout";

import { profile } from "@/data/profile";

import { cn } from "@/utils/cn";

import { BiographyCard } from "./BiographyCard";
import { StatisticsGrid } from "./StatisticsGrid";
import { StrengthCard } from "./StrengthCard";

export function AboutSection() {
  const { biography, statistics, strengths } = profile;

  const hasBiography = biography.length > 0;
  const hasStatistics = statistics.length > 0;
  const hasStrengths = strengths.length > 0;

  return (
    <Section id="about" variant="default" aria-labelledby="about-heading">
      <AnimatedReveal direction="up">
        <SectionTitle
          number={1}
          eyebrow="About Me"
          title="Behind the work"
          accent="."
          description="My journey, professional experience and approach to building digital experiences."
          headingId="about-heading"
        />
      </AnimatedReveal>

      {(hasBiography || hasStatistics) && (
        <div
          className={cn(
            "grid items-stretch gap-6",
            hasBiography && hasStatistics && "lg:grid-cols-[3fr_2fr]",
          )}
        >
          {hasBiography && (
            <AnimatedReveal direction="up" className="h-full">
              <BiographyCard biography={biography} />
            </AnimatedReveal>
          )}

          {hasStatistics && <StatisticsGrid statistics={statistics} />}
        </div>
      )}

      {hasStrengths && (
        <div className="mt-10 lg:mt-12">
          <AnimatedReveal direction="up">
            <h3 className="mb-6 font-heading text-xl font-semibold text-foreground lg:text-2xl">
              What drives my work
            </h3>
          </AnimatedReveal>

          <StaggerContainer
            stagger={0.1}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {strengths.map((strength) => (
              <StaggerItem key={strength.id} direction="up" className="h-full">
                <StrengthCard strength={strength} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      )}
    </Section>
  );
}
