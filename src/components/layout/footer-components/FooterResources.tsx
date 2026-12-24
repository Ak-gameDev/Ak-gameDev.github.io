import { Download, FolderOpen, ArrowUpRight } from "lucide-react";

import type { NavigationItem } from "@/types";

import { NavigationLink } from "@/components/common";

import { getNavigationItems } from "@/utils/navigationUtils";

function getResourceIcon(item: NavigationItem) {
  if (item.target.type === "download") {
    return <Download size={16} aria-hidden="true" />;
  }

  if (item.target.type === "route" && item.target.path === "/projects") {
    return <FolderOpen size={16} aria-hidden="true" />;
  }

  return <ArrowUpRight size={16} aria-hidden="true" />;
}

export function FooterResources() {
  const resourceItems = getNavigationItems("footer").filter(
    (item) => item.target.type !== "section",
  );

  if (resourceItems.length === 0) {
    return null;
  }

  return (
    <nav
      aria-labelledby="footer-resources-heading"
      className="min-w-0 space-y-4"
    >
      <h2
        id="footer-resources-heading"
        className="font-heading text-base font-semibold text-foreground"
      >
        Resources
      </h2>

      <ul className="space-y-1">
        {resourceItems.map((item) => (
          <li key={item.id}>
            <NavigationLink
              target={item.target}
              className="group inline-flex min-h-8 items-center gap-2.5 rounded-sm py-1 text-sm text-secondary transition-colors duration-150 hover:text-accent"
            >
              <span className="shrink-0 text-accent">
                {getResourceIcon(item)}
              </span>

              <span>
                {item.target.type === "download"
                  ? "Download Resume"
                  : item.label}
              </span>
            </NavigationLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
