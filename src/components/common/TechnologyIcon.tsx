import { createElement } from "react";
import { Code } from "lucide-react";

import type { Technology } from "@/types";

import { getTechnologyIcon } from "@/utils/technologyIconRegistry";
import { cn } from "@/utils/cn";

interface TechnologyIconProps {
  technology: Technology;
  size?: number;
  monochrome?: boolean;
  className?: string;
}

export function TechnologyIcon({
  technology,
  size = 24,
  monochrome = false,
  className,
}: TechnologyIconProps) {
  const definition = getTechnologyIcon(technology.iconKey);

  const icon = definition?.icon ?? Code;
  const color = monochrome
    ? "currentColor"
    : (technology.color ?? definition?.color ?? "currentColor");

  return createElement(icon, {
    size,
    color,
    "aria-hidden": true,
    className: cn("shrink-0", className),
  });
}
