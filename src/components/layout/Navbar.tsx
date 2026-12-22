import { Download } from "lucide-react";

import { Container } from "./Container";
import { Logo } from "./Logo";
import { NavigationLink } from "@/components/common";
import { profile } from "@/data/profile";
import { getNavigationItems } from "@/utils/navigationUtils";

export function Navbar() {
  const items = getNavigationItems("navbar");

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
      <Container className="flex h-(--navbar-height) items-center justify-between gap-6">
        <NavigationLink
          target={{ type: "section", sectionId: "home" }}
          ariaLabel="Go to homepage"
        >
          <Logo
            initials={profile.initials}
            name={profile.displayName}
            showName={false}
          />
        </NavigationLink>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {items
            .filter((item) => item.target.type !== "download")
            .map((item) => (
              <NavigationLink
                key={item.id}
                target={item.target}
                className="text-sm font-medium text-secondary transition-colors hover:text-accent"
              >
                {item.label}
              </NavigationLink>
            ))}
        </nav>

        {profile.resumePath && (
          <NavigationLink
            target={{
              type: "download",
              path: profile.resumePath,
              fileName: "Amit_Kumar_Resume.pdf",
            }}
            className="inline-flex min-h-10 items-center gap-2 rounded-button bg-primary-hover px-4 text-sm font-medium text-white"
          >
            <Download size={16} />
            Resume
          </NavigationLink>
        )}
      </Container>
    </header>
  );
}
