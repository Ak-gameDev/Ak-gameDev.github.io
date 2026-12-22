import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useLocation } from "react-router-dom";

import type { SectionId } from "@/types";
import { NavigationLink } from "@/components/common";
import { getNavigationItems } from "@/utils/navigationUtils";
import { cn } from "@/utils/cn";

interface DesktopNavigationProps {
  activeSection: SectionId | null;
}

export function DesktopNavigation({ activeSection }: DesktopNavigationProps) {
  const reducedMotion = useReducedMotion();
  const { pathname } = useLocation();

  const items = getNavigationItems("navbar").filter(
    (item) => item.target.type !== "download",
  );

  return (
    <nav
      aria-label="Main navigation"
      className="hidden items-center gap-5 lg:flex xl:gap-7"
    >
      <LayoutGroup id="desktop-navigation">
        {items.map((item) => {
          const isActive =
            item.target.type === "section" &&
            item.target.sectionId === activeSection;

          const ariaCurrent = isActive
            ? pathname === "/"
              ? "location"
              : "page"
            : undefined;

          return (
            <NavigationLink
              key={item.id}
              target={item.target}
              aria-current={ariaCurrent}
              className={cn(
                "relative inline-flex min-h-11 items-center whitespace-nowrap px-1 text-sm font-medium transition-colors duration-200",
                isActive
                  ? "text-accent"
                  : "text-secondary hover:text-foreground",
              )}
            >
              {item.label}

              {isActive && (
                <motion.span
                  layoutId={
                    reducedMotion ? undefined : "active-navigation-underline"
                  }
                  className="absolute inset-x-1 bottom-0 h-0.5 rounded-full bg-primary"
                  transition={{
                    duration: reducedMotion ? 0 : 0.2,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  aria-hidden="true"
                />
              )}
            </NavigationLink>
          );
        })}
      </LayoutGroup>
    </nav>
  );
}
