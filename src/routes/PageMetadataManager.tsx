import { matchPath, useLocation } from "react-router-dom";

import type { PageMetadata } from "@/types";

import { siteConfig } from "@/data/siteConfig";

import { usePageMetadata } from "@/hooks/usePageMetadata";

import { formatPageTitle } from "@/utils/metadataUtils";
import { getProjectBySlug } from "@/utils/projectUtils";

function getPageMetadata(pathname: string): PageMetadata {
  // Homepage
  if (pathname === "/") {
    return {
      title: siteConfig.title,
      description: siteConfig.description,
    };
  }

  // All Projects Page
  if (pathname === "/projects" || pathname === "/projects/") {
    return {
      title: formatPageTitle("Projects"),
      description: `Explore the game development projects, technical contributions and development experience of ${siteConfig.name}.`,
    };
  }

  // Project Details Page
  const projectMatch = matchPath("/projects/:slug", pathname);

  if (projectMatch?.params.slug && siteConfig.features.projectDetails) {
    const project = getProjectBySlug(projectMatch.params.slug);

    if (project) {
      const previewImage = project.coverImage ?? project.thumbnail;

      return {
        title: formatPageTitle(project.title),
        description: project.shortDescription,
        image: previewImage.src,
        imageAlt: previewImage.alt,
      };
    }
  }

  // Not Found Page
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
