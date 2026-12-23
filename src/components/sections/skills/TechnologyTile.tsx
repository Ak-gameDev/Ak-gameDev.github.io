import { TechnologyIcon } from "@/components/common";

import type { Technology } from "@/types";

interface TechnologyTileProps {
  technology: Technology;
}

export function TechnologyTile({ technology }: TechnologyTileProps) {
  return (
    <li className="group flex min-h-28 min-w-0 flex-col items-center justify-center gap-3 rounded-card border border-border bg-surface-elevated/60 p-4 text-center transition-[background-color,border-color,transform] duration-250 hover:border-primary/60 hover:bg-surface-elevated motion-safe:hover:-translate-y-1 sm:min-h-32 lg:p-5">
      <TechnologyIcon
        technology={technology}
        size={40}
        className="transition-transform duration-250 motion-safe:group-hover:scale-110"
      />

      <span className="text-sm leading-snug font-medium wrap-break-word text-foreground">
        {technology.name}
      </span>
    </li>
  );
}
