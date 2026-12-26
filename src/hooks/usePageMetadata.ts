import { useEffect } from "react";

import type { PageMetadata } from "@/types";

import { assetPath } from "@/utils/assetPath";
import { updateMetaTag, removeMetaTag } from "@/utils/metadataUtils";

const DEFAULT_SOCIAL_IMAGE = "/images/social/portfolio-preview.png";

const DEFAULT_SOCIAL_IMAGE_ALT = "Amit Kumar - Unity Game Developer Portfolio";

export function usePageMetadata({
  title,
  description,
  image,
  imageAlt,
  robots = "index, follow",
}: PageMetadata): void {
  useEffect(() => {
    document.title = title;

    // Primary SEO Metadata
    updateMetaTag("name", "description", description);
    updateMetaTag("name", "robots", robots);

    // Open Graph Metadata
    updateMetaTag("property", "og:title", title);
    updateMetaTag("property", "og:description", description);

    // Twitter / X Metadata
    updateMetaTag("name", "twitter:title", title);
    updateMetaTag("name", "twitter:description", description);

    // Resolve Social Sharing Image
    const useDefaultImage = !image;

    const resolvedImage = image || DEFAULT_SOCIAL_IMAGE;

    const resolvedImageAlt = useDefaultImage
      ? DEFAULT_SOCIAL_IMAGE_ALT
      : imageAlt || title;

    const imageUrl = new URL(assetPath(resolvedImage), window.location.origin)
      .href;

    // Social Sharing Image Metadata
    updateMetaTag("property", "og:image", imageUrl);
    updateMetaTag("property", "og:image:alt", resolvedImageAlt);

    updateMetaTag("name", "twitter:image", imageUrl);
    updateMetaTag("name", "twitter:image:alt", resolvedImageAlt);

    // Default Image Dimensions
    if (useDefaultImage) {
      updateMetaTag("property", "og:image:width", "1200");
      updateMetaTag("property", "og:image:height", "630");
      updateMetaTag("property", "og:image:type", "image/png");
    } else {
      removeMetaTag("property", "og:image:width");
      removeMetaTag("property", "og:image:height");
      removeMetaTag("property", "og:image:type");
    }
  }, [title, description, image, imageAlt, robots]);
}
