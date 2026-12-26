import { useEffect } from "react";

import type { PageMetadata } from "@/types";

import { assetPath } from "@/utils/assetPath";
import { updateMetaTag, removeMetaTag } from "@/utils/metadataUtils";

export function usePageMetadata({
  title,
  description,
  image,
  robots = "index, follow",
}: PageMetadata): void {
  useEffect(() => {
    document.title = title;

    updateMetaTag("name", "description", description);
    updateMetaTag("name", "robots", robots);

    updateMetaTag("property", "og:title", title);
    updateMetaTag("property", "og:description", description);

    updateMetaTag("name", "twitter:title", title);
    updateMetaTag("name", "twitter:description", description);

    if (image) {
      const imageUrl = new URL(assetPath(image), window.location.origin).href;

      updateMetaTag("property", "og:image", imageUrl);
      updateMetaTag("name", "twitter:image", imageUrl);
    } else {
      removeMetaTag("property", "og:image");
      removeMetaTag("name", "twitter:image");
    }
  }, [title, description, image, robots]);
}
