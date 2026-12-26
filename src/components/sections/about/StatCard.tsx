import { AnimatedCounter } from "@/components/animation";
import { Card, DynamicIcon } from "@/components/common";

import type { ProfileStatistic } from "@/types";

interface StatCardProps {
  statistic: ProfileStatistic;
}

export function StatCard({ statistic }: StatCardProps) {
  return (
    <Card
      padding="md"
      className="flex h-full min-h-44 flex-col justify-between gap-5 lg:p-8"
    >
      {statistic.iconKey && (
        <div className="flex size-11 items-center justify-center rounded-button border border-primary/20 bg-primary/10 text-accent">
          <DynamicIcon iconKey={statistic.iconKey} size={22} />
        </div>
      )}

      <div className="space-y-2">
        <div className="font-heading text-4xl leading-none font-bold text-accent tabular-nums lg:text-5xl">
          <AnimatedCounter
            value={statistic.value}
            prefix={statistic.prefix}
            suffix={statistic.suffix}
            decimals={statistic.decimals ?? 0}
            duration={1.2}
          />
        </div>

        <p className="text-sm leading-relaxed font-medium text-secondary sm:text-base">
          {statistic.label}
        </p>
      </div>
    </Card>
  );
}
