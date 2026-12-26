import { RotateCcw, SearchX } from "lucide-react";

import { Button, Card } from "@/components/common";

interface ProjectFilterEmptyStateProps {
  categoryLabel: string;
  onReset: () => void;
}

export function ProjectFilterEmptyState({
  categoryLabel,
  onReset,
}: ProjectFilterEmptyStateProps) {
  return (
    <Card
      padding="lg"
      className="flex min-h-80 flex-col items-center justify-center gap-5 text-center"
    >
      <div className="flex size-16 items-center justify-center rounded-card border border-primary/20 bg-primary/10 text-accent">
        <SearchX size={32} aria-hidden="true" />
      </div>

      <h2 className="font-heading text-2xl font-semibold text-foreground">
        No Matching Projects
      </h2>

      <p className="max-w-lg text-base leading-relaxed text-secondary">
        No projects are currently available in the {categoryLabel} category.
        Reset the filters to explore the complete project collection.
      </p>

      <Button
        variant="outline"
        onClick={onReset}
        leftIcon={<RotateCcw size={18} aria-hidden="true" />}
      >
        Reset Filters
      </Button>
    </Card>
  );
}
