import { RotateCcw } from "lucide-react";

import { Button } from "@/components/common";

interface ProjectResultsSummaryProps {
  filteredCount: number;
  totalCount: number;
  hasActiveFilter: boolean;
  onReset: () => void;
}

export function ProjectResultsSummary({
  filteredCount,
  totalCount,
  hasActiveFilter,
  onReset,
}: ProjectResultsSummaryProps) {
  return (
    <div className="flex min-h-11 flex-wrap items-center justify-between gap-3">
      <p
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="text-sm text-secondary"
      >
        Showing{" "}
        <span className="font-semibold text-foreground tabular-nums">
          {filteredCount}
        </span>{" "}
        of{" "}
        <span className="font-semibold text-foreground tabular-nums">
          {totalCount}
        </span>{" "}
        {totalCount === 1 ? "project" : "projects"}
      </p>

      {hasActiveFilter && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onReset}
          leftIcon={<RotateCcw size={16} aria-hidden="true" />}
        >
          Reset filters
        </Button>
      )}
    </div>
  );
}
