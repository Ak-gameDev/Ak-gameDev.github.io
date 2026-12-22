import { Card, DynamicIcon } from "@/components/common";

import type { ProfileStrength } from "@/types";

interface StrengthCardProps {
  strength: ProfileStrength;
}

export function StrengthCard({ strength }: StrengthCardProps) {
  return (
    <Card padding="md" hoverable className="group flex h-full flex-col gap-4">
      {strength.iconKey && (
        <div className="flex size-12 items-center justify-center rounded-button border border-primary/20 bg-primary/10 text-accent transition-colors duration-250 group-hover:border-primary/50 group-hover:bg-primary/20">
          <DynamicIcon iconKey={strength.iconKey} size={26} />
        </div>
      )}

      <h3 className="font-heading text-xl font-semibold text-foreground">
        {strength.title}
      </h3>

      <p className="text-sm leading-relaxed text-secondary sm:text-base">
        {strength.description}
      </p>
    </Card>
  );
}
