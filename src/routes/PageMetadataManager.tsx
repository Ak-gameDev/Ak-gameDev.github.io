import { matchPath, useLocation } from "react-router-dom";

import type { PageMetadata } from "@/types";

import { siteConfig } from "@/data/siteConfig";

import { usePageMetadata } from "@/hooks/usePageMetadata";

import { formatPageTitle } from "@/utils/metadataUtils";
import { getProjectBySlug } from "@/utils/projectUtils";

function getPageMetadata(pathname: string): PageMetadata {
  if (pathname === "/") {
    return {
      title: siteConfig.title,
      description: siteConfig.description,
    };
  }

  if (pathname === "/projects" || pathname === "/projects/") {
    return {
      title: formatPageTitle("Projects"),
      description: `Explore the game development projects, technical contributions and development experience of ${siteConfig.name}.`,
    };
  }

  const projectMatch = matchPath("/projects/:slug", pathname);

  if (projectMatch?.params.slug && siteConfig.features.projectDetails) {
    const project = getProjectBySlug(projectMatch.params.slug);

    if (project) {
      return {
        title: formatPageTitle(project.title),
        description: project.shortDescription,
        image: project.coverImage?.src ?? project.thumbnail.src,
      };
    }
  }

  return {
    title: formatPageTitle("Page Not Found"),
    description: "The requested portfolio page could not be found.",
    robots: "noindex, follow",
  };
}

export function PageMetadataManager() {
  const { pathname } = useLocation();

  usePageMetadata(getPageMetadata(pathname));

  return null;
}
