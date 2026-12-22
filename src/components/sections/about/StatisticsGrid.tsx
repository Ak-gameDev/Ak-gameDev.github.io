import { AnimatedReveal } from "@/components/animation";

import type { ProfileStatistic } from "@/types";

import { cn } from "@/utils/cn";

import { StatCard } from "./StatCard";

interface StatisticsGridProps {
  statistics: readonly ProfileStatistic[];
}

export function StatisticsGrid({ statistics }: StatisticsGridProps) {
  const count = statistics.length;

  if (count === 0) {
    return null;
  }

  return (
    <div
      className={cn(
        "grid h-full auto-rows-fr gap-6",
        count === 1
          ? "grid-cols-1"
          : count === 2
            ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-1"
            : "grid-cols-1 sm:grid-cols-2",
      )}
    >
      {statistics.map((statistic, index) => (
        <AnimatedReveal
          key={statistic.id}
          direction="up"
          delay={Math.min(index * 0.08, 0.32)}
          className={cn(
            "h-full",
            count > 2 &&
              count % 2 !== 0 &&
              index === count - 1 &&
              "sm:col-span-2",
          )}
        >
          <StatCard statistic={statistic} />
        </AnimatedReveal>
      ))}
    </div>
  );
}
