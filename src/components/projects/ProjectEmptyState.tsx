import { ArrowRight, FolderOpen } from "lucide-react";

import { Card, NavigationLink } from "@/components/common";

import type { NavigationTarget } from "@/types";

interface ProjectEmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  actionTarget?: NavigationTarget;
}

export function ProjectEmptyState({
  title = "Projects Coming Soon",
  description = "I'm currently preparing detailed case studies showcasing my development experience and technical contributions.",
  actionLabel = "Explore My Experience",
  actionTarget = { type: "section", sectionId: "experience" },
}: ProjectEmptyStateProps) {
  return (
    <Card
      padding="lg"
      className="flex min-h-80 flex-col items-center justify-center gap-5 text-center lg:py-16"
    >
      <div className="flex size-16 items-center justify-center rounded-card border border-primary/20 bg-primary/10 text-accent">
        <FolderOpen size={32} aria-hidden="true" />
      </div>

      <h3 className="font-heading text-2xl font-semibold text-foreground">
        {title}
      </h3>

      <p className="max-w-lg text-base leading-relaxed text-secondary">
        {description}
      </p>

      <NavigationLink
        target={actionTarget}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-button border border-primary px-5 text-sm font-medium text-accent transition-colors duration-200 hover:bg-primary/10"
      >
        {actionLabel}
        <ArrowRight size={18} aria-hidden="true" />
      </NavigationLink>
    </Card>
  );
}
