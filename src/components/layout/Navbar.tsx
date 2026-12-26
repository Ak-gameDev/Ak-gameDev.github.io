import { Menu, X } from "lucide-react";

import { NavigationLink } from "@/components/common";
import { profile } from "@/data/profile";

import { useScrolled, useActiveSection, useMobileMenu } from "@/hooks";
import { cn } from "@/utils/cn";

import { Container } from "./Container";
import { Logo } from "./Logo";

import { DesktopNavigation, MobileMenu, ResumeLink } from "./navigation";

export function Navbar() {
  const isScrolled = useScrolled(16);
  const activeSection = useActiveSection();

  const { isOpen, menuButtonRef, navigationRef, toggleMenu, closeMenu } =
    useMobileMenu();

  return (
    <header
      ref={navigationRef}
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-[background-color,border-color,box-shadow] duration-200",
        isScrolled || isOpen
          ? "border-border bg-background/95 shadow-card backdrop-blur-xl"
          : "border-transparent bg-background/70 backdrop-blur-sm",
      )}
    >
      <Container className="flex h-(--navbar-height) items-center justify-between gap-4">
        <NavigationLink
          target={{ type: "section", sectionId: "home" }}
          onClick={closeMenu}
          ariaLabel={`Go to ${profile.displayName}'s homepage`}
          className="shrink-0 rounded-button"
        >
          <Logo
            initials={profile.initials}
            name={profile.displayName}
            showName={false}
            size="md"
            variant="filled"
          />
        </NavigationLink>

        <DesktopNavigation activeSection={activeSection} />

        <div className="hidden shrink-0 lg:block">
          <ResumeLink size="sm" />
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={toggleMenu}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-button border border-border bg-surface text-secondary transition-colors duration-200 hover:bg-surface-elevated hover:text-foreground lg:hidden"
        >
          {isOpen ? (
            <X size={22} aria-hidden="true" />
          ) : (
            <Menu size={22} aria-hidden="true" />
          )}
        </button>
      </Container>

      <MobileMenu
        isOpen={isOpen}
        activeSection={activeSection}
        onClose={closeMenu}
      />
    </header>
  );
}
