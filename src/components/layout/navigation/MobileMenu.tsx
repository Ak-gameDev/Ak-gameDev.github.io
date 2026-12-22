import { ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import type { SectionId } from "@/types";
import { NavigationLink } from "@/components/common";
import { Container } from "@/components/layout/Container";
import { getNavigationItems } from "@/utils/navigationUtils";
import { cn } from "@/utils/cn";

import { ResumeLink } from "./ResumeLink";

interface MobileMenuProps {
  isOpen: boolean;
  activeSection: SectionId | null;
  onClose: () => void;
}

export function MobileMenu({
  isOpen,
  activeSection,
  onClose,
}: MobileMenuProps) {
  const reducedMotion = useReducedMotion();

  const items = getNavigationItems("mobile").filter(
    (item) => item.target.type !== "download",
  );

  return (
    <div id="mobile-navigation" className="lg:hidden" inert={!isOpen}>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{
              height: reducedMotion ? "auto" : 0,
              opacity: reducedMotion ? 1 : 0,
            }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: reducedMotion ? "auto" : 0, opacity: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="overflow-hidden border-t border-border bg-background"
          >
            <Container className="max-h-[calc(100dvh-var(--navbar-height))] overflow-y-auto overscroll-contain py-4">
              <nav aria-label="Mobile navigation" className="space-y-1">
                {items.map((item) => {
                  const isActive =
                    item.target.type === "section" &&
                    item.target.sectionId === activeSection;

                  return (
                    <NavigationLink
                      key={item.id}
                      target={item.target}
                      onClick={onClose}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "flex min-h-12 items-center justify-between rounded-button px-4 py-3 text-sm font-medium transition-colors duration-200",
                        isActive
                          ? "bg-primary/10 text-accent"
                          : "text-secondary hover:bg-surface hover:text-foreground",
                      )}
                    >
                      <span>{item.label}</span>

                      {isActive && (
                        <ChevronRight size={16} aria-hidden="true" />
                      )}
                    </NavigationLink>
                  );
                })}
              </nav>

              <div className="mt-4 border-t border-border pt-4">
                <ResumeLink
                  fullWidth
                  label="Download Resume"
                  onClick={onClose}
                />
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
