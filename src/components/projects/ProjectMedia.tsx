import { useState } from "react";
import { ImageOff, Play } from "lucide-react";

import type { ImageAsset } from "@/types";

import { assetPath } from "@/utils/assetPath";
import { cn } from "@/utils/cn";

interface ProjectMediaProps {
  image?: ImageAsset;
  title: string;
  hasVideo?: boolean;
  className?: string;
  priority?: boolean;
}

export function ProjectMedia({
  image,
  title,
  hasVideo = false,
  className,
  priority = false,
}: ProjectMediaProps) {
  const [failedSource, setFailedSource] = useState<string | null>(null);

  const source = image ? assetPath(image.src) : "";
  const showImage = Boolean(source) && failedSource !== source;

  return (
    <div
      className={cn(
        "relative isolate aspect-video overflow-hidden bg-surface-elevated",
        className,
      )}
    >
      {showImage ? (
        <img
          src={source}
          alt={image?.alt ?? title}
          width={image?.width ?? 1280}
          height={image?.height ?? 720}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          onError={() => setFailedSource(source)}
          className="h-full w-full object-cover transition-transform duration-250 motion-safe:group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-linear-to-br from-surface-elevated to-background p-6 text-center">
          <ImageOff size={36} className="text-muted" aria-hidden="true" />

          <span className="text-sm font-medium text-secondary">{title}</span>

          <span className="text-xs text-secondary">
            Project preview unavailable
          </span>
        </div>
      )}

      {hasVideo && (
        <div className="absolute right-3 bottom-3 inline-flex items-center gap-2 rounded-button border border-white/10 bg-black/75 px-3 py-2 text-xs font-medium text-white backdrop-blur-sm">
          <Play size={14} aria-hidden="true" />
          Video available
        </div>
      )}
    </div>
  );
}
