import { Container } from "./Container";
import { NavigationLink } from "@/components/common";
import { profile } from "@/data/profile";
import { getNavigationItems } from "@/utils/navigationUtils";

export function Footer() {
  const items = getNavigationItems("footer");

  return (
    <footer className="border-t border-border bg-surface">
      <Container className="space-y-8 py-10">
        <div className="space-y-2">
          <p className="font-heading text-xl font-bold">
            {profile.displayName}
            <span className="text-accent">.</span>
          </p>

          <p className="text-sm text-secondary">{profile.designation}</p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-x-6 gap-y-3"
        >
          {items.map((item) => (
            <NavigationLink
              key={item.id}
              target={item.target}
              className="text-sm text-secondary transition-colors hover:text-accent"
            >
              {item.label}
            </NavigationLink>
          ))}
        </nav>

        <div className="border-t border-border pt-6">
          <p className="text-sm text-secondary">
            © {new Date().getFullYear()} {profile.fullName}. All rights
            reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
