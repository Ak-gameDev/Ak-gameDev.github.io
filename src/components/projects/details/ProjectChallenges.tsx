import { CircleAlert, CircleCheck, Lightbulb } from "lucide-react";

import { Card } from "@/components/common";

import type { TechnicalChallenge } from "@/types";

import { CaseStudySection } from "./CaseStudySection";

interface ProjectChallengesProps {
  challenges: readonly TechnicalChallenge[];
}

export function ProjectChallenges({ challenges }: ProjectChallengesProps) {
  if (challenges.length === 0) {
    return null;
  }

  return (
    <CaseStudySection
      id="project-challenges"
      title="Technical Challenges & Solutions"
      description="Technical problems encountered during development and the engineering approaches used to address them."
    >
      <div className="space-y-6">
        {challenges.map((challenge, index) => (
          <Card key={challenge.id} padding="lg" className="space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-widest text-accent uppercase">
                Challenge {String(index + 1).padStart(2, "0")}
              </p>

              <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
                {challenge.title}
              </h3>
            </div>

            <div className="space-y-6 border-l border-border pl-5">
              <div className="space-y-3">
                <h4 className="flex items-center gap-2 font-medium text-warning">
                  <CircleAlert size={20} aria-hidden="true" />
                  Challenge
                </h4>

                <p className="leading-relaxed text-secondary">
                  {challenge.challenge}
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="flex items-center gap-2 font-medium text-accent">
                  <Lightbulb size={20} aria-hidden="true" />
                  Solution
                </h4>

                <p className="leading-relaxed text-secondary">
                  {challenge.solution}
                </p>
              </div>

              {challenge.result && (
                <div className="space-y-3">
                  <h4 className="flex items-center gap-2 font-medium text-success">
                    <CircleCheck size={20} aria-hidden="true" />
                    Result
                  </h4>

                  <p className="leading-relaxed text-secondary">
                    {challenge.result}
                  </p>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </CaseStudySection>
  );
}
