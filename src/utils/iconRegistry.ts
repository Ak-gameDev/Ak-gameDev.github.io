import {
  Activity,
  BookOpen,
  Briefcase,
  ChartNoAxesColumn,
  Code,
  Gamepad2,
  Gauge,
  Globe,
  Layers,
  Lightbulb,
  Mail,
  MapPin,
  Network,
  Smartphone,
  User,
  Wrench,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

const iconRegistry: Record<string, LucideIcon> = {
  activity: Activity,
  analytics: ChartNoAxesColumn,
  "book-open": BookOpen,
  briefcase: Briefcase,
  code: Code,
  gamepad: Gamepad2,
  gauge: Gauge,
  globe: Globe,
  layers: Layers,
  lightbulb: Lightbulb,
  mail: Mail,
  "map-pin": MapPin,
  network: Network,
  smartphone: Smartphone,
  user: User,
  wrench: Wrench,
};

export function getIconByKey(key?: string): LucideIcon | undefined {
  if (!key) {
    return undefined;
  }

  return iconRegistry[key];
}

export function hasIcon(key: string): boolean {
  return Object.hasOwn(iconRegistry, key);
}
