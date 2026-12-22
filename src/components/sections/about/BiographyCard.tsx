import { ArrowUpRight, UserRound } from "lucide-react";

import { Card, NavigationLink } from "@/components/common";

interface BiographyCardProps {
  biography: readonly string[];
}

export function BiographyCard({ biography }: BiographyCardProps) {
  return (
    <Card padding="lg" className="flex h-full flex-col gap-6">
      <div className="flex size-12 items-center justify-center rounded-button border border-primary/20 bg-primary/10 text-accent">
        <UserRound size={26} aria-hidden="true" />
      </div>

      <h3 className="font-heading text-2xl font-semibold text-foreground lg:text-3xl">
        My Journey
      </h3>

      <div className="space-y-4">
        {biography.map((paragraph, index) => (
          <p key={index} className="text-base leading-relaxed text-secondary">
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mt-auto border-t border-border pt-5">
        <NavigationLink
          target={{ type: "section", sectionId: "experience" }}
          className="group inline-flex min-h-11 items-center gap-2 rounded-button text-sm font-medium text-accent transition-colors duration-200 hover:text-foreground"
        >
          Explore my experience
          <ArrowUpRight
            size={18}
            aria-hidden="true"
            className="transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
          />
        </NavigationLink>
      </div>
    </Card>
  );
}
