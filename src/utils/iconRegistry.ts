import {
  Activity,
  BookOpen,
  Briefcase,
  Code,
  Gamepad2,
  Globe,
  Layers,
  Lightbulb,
  Mail,
  MapPin,
  Network,
  Smartphone,
  UserRound,
  Wrench,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

const iconRegistry: Record<string, LucideIcon> = {
  activity: Activity,
  "book-open": BookOpen,
  briefcase: Briefcase,
  code: Code,
  gamepad: Gamepad2,
  globe: Globe,
  layers: Layers,
  lightbulb: Lightbulb,
  mail: Mail,
  "map-pin": MapPin,
  network: Network,
  smartphone: Smartphone,
  user: UserRound,
  wrench: Wrench,
};

export function getIconByKey(key?: string): LucideIcon | undefined {
  if (!key) {
    return undefined;
  }

  return iconRegistry[key];
}

export function hasIcon(key: string): boolean {
  return Boolean(getIconByKey(key));
}
