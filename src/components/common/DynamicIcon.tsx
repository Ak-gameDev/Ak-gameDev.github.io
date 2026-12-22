import { createElement } from "react";
import { CircleHelp } from "lucide-react";

import type { LucideProps } from "lucide-react";

import { getIconByKey } from "@/utils/iconRegistry";

interface DynamicIconProps extends LucideProps {
  iconKey?: string;
  showFallback?: boolean;
}

export function DynamicIcon({
  iconKey,
  showFallback = true,
  size = 24,
  ...props
}: DynamicIconProps) {
  const Icon = getIconByKey(iconKey);

  if (!Icon && !showFallback) {
    return null;
  }

  return createElement(Icon ?? CircleHelp, {
    size,
    "aria-hidden": true,
    ...props,
  });
}
