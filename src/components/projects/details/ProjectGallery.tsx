import { useState } from "react";
import { Maximize2 } from "lucide-react";

import { ImageLightbox } from "@/components/media";

import type { ImageAsset } from "@/types";

import { ProjectMedia } from "../ProjectMedia";
import { CaseStudySection } from "./CaseStudySection";

interface ProjectGalleryProps {
  images: readonly ImageAsset[];
}

export function ProjectGallery({ images }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (images.length === 0) {
    return null;
  }

  return (
    <CaseStudySection
      id="project-gallery"
      title="Media Gallery"
      description="Screenshots and visual demonstrations of the project. Select an image to view it in full size."
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, index) => (
          <figure
            key={`${image.src}-${index}`}
            className="min-w-0 overflow-hidden rounded-card border border-border bg-surface"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Enlarge image ${index + 1}: ${image.alt}`}
              className="group relative block w-full overflow-hidden text-left"
            >
              <ProjectMedia image={image} title={image.alt} />

              <div className="absolute right-3 bottom-3 flex size-10 items-center justify-center rounded-button border border-white/15 bg-black/70 text-white transition-colors group-hover:bg-primary-hover">
                <Maximize2 size={18} aria-hidden="true" />
              </div>
            </button>

            {image.caption && (
              <figcaption className="p-4 text-sm leading-relaxed text-secondary">
                {image.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      {activeIndex !== null && images[activeIndex] && (
        <ImageLightbox
          images={images}
          activeIndex={activeIndex}
          onIndexChange={setActiveIndex}
          onClose={() => setActiveIndex(null)}
        />
      )}
    </CaseStudySection>
  );
}
