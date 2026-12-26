import type { ProjectFilter, ProjectFilterOption } from "@/types";

import { cn } from "@/utils/cn";

interface ProjectFiltersProps {
  options: readonly ProjectFilterOption[];
  activeFilter: ProjectFilter;
  onFilterChange: (filter: ProjectFilter) => void;
}

export function ProjectFilters({
  options,
  activeFilter,
  onFilterChange,
}: ProjectFiltersProps) {
  if (options.length === 0) {
    return null;
  }

  return (
    <div
      role="group"
      aria-label="Filter projects by category"
      className="flex flex-wrap items-center gap-2 sm:gap-3"
    >
      {options.map((option) => {
        const isActive = option.value === activeFilter;

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onFilterChange(option.value)}
            className={cn(
              "inline-flex min-h-11 items-center justify-center gap-2 rounded-button border px-4 py-2 text-sm font-medium transition-colors duration-200",
              isActive
                ? "border-primary bg-primary/15 text-accent"
                : "border-border bg-surface text-secondary hover:border-primary/50 hover:text-foreground",
            )}
          >
            <span>{option.label}</span>

            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-xs tabular-nums",
                isActive
                  ? "bg-primary/20 text-accent"
                  : "bg-surface-elevated text-secondary",
              )}
            >
              {option.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
