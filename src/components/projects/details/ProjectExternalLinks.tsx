import { ExternalLink } from "lucide-react";

import type { ProjectLink } from "@/types";

import { getSafeExternalUrl } from "@/utils/mediaUtils";

import { CaseStudySection } from "./CaseStudySection";

interface ProjectExternalLinksProps {
  links: readonly ProjectLink[];
}

export function ProjectExternalLinks({ links }: ProjectExternalLinksProps) {
  const validLinks = links.flatMap((link) => {
    const url = getSafeExternalUrl(link.url);

    return url ? [{ ...link, url }] : [];
  });

  if (validLinks.length === 0) {
    return null;
  }

  return (
    <CaseStudySection id="project-links" title="Project Links">
      <div className="flex flex-wrap gap-4">
        {validLinks.map((link, index) => (
          <a
            key={`${link.url}-${index}`}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-12 items-center gap-3 rounded-button border border-border bg-surface px-5 py-3 text-sm font-medium text-foreground transition-colors duration-200 hover:border-primary hover:text-accent"
          >
            {link.label}

            <ExternalLink
              size={16}
              className="text-secondary group-hover:text-accent"
              aria-hidden="true"
            />
          </a>
        ))}
      </div>
    </CaseStudySection>
  );
}
