import type {
  NavigationItem,
  NavigationPlacement,
  SocialLink,
  SocialPlacement,
  SectionId,
} from "@/types";

import { navigation } from "@/data/navigation";
import { socialLinks } from "@/data/socialLinks";

export function getNavigationItems(
  placement: NavigationPlacement,
): NavigationItem[] {
  return navigation
    .filter((item) => item.placements.includes(placement))
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
}

export function getSocialLinks(placement: SocialPlacement): SocialLink[] {
  return socialLinks
    .filter((item) => item.placements.includes(placement))
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
}

export function getSectionPath(sectionId: SectionId): string {
  return `/?section=${encodeURIComponent(sectionId)}`;
}

export function isSectionId(value: string | null): value is SectionId {
  return (
    value === "home" ||
    value === "about" ||
    value === "projects" ||
    value === "skills" ||
    value === "experience" ||
    value === "contact"
  );
}
