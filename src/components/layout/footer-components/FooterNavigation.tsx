import { NavigationLink } from "@/components/common";

import { getNavigationItems } from "@/utils/navigationUtils";

export function FooterNavigation() {
  const navigationItems = getNavigationItems("footer").filter(
    (item) => item.target.type === "section",
  );

  if (navigationItems.length === 0) {
    return null;
  }

  return (
    <nav
      aria-labelledby="footer-navigation-heading"
      className="min-w-0 space-y-4"
    >
      <h2
        id="footer-navigation-heading"
        className="font-heading text-base font-semibold text-foreground"
      >
        Quick Links
      </h2>

      <ul className="space-y-1">
        {navigationItems.map((item) => (
          <li key={item.id}>
            <NavigationLink
              target={item.target}
              className="inline-flex min-h-8 items-center rounded-sm py-1 text-sm text-secondary transition-colors duration-150 hover:text-accent"
            >
              {item.label}
            </NavigationLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
