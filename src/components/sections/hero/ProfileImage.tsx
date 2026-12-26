import { useState } from "react";

import type { ImageAsset } from "@/types";

import { assetPath } from "@/utils/assetPath";
import { cn } from "@/utils/cn";

interface ProfileImageProps {
  photograph?: ImageAsset;
  name: string;
  initials: string;
  className?: string;
}

export function ProfileImage({
  photograph,
  name,
  initials,
  className,
}: ProfileImageProps) {
  const [failedSource, setFailedSource] = useState<string | null>(null);

  const source = photograph ? assetPath(photograph.src) : "";

  const showImage = Boolean(source) && failedSource !== source;

  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-60 sm:max-w-72 lg:max-w-100",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 translate-x-2 translate-y-2 rounded-image border border-primary/60 lg:translate-x-3 lg:translate-y-3"
        aria-hidden="true"
      />

      <div className="relative aspect-3/4 overflow-hidden rounded-image border border-border bg-surface shadow-glow">
        {showImage && photograph ? (
          <img
            src={source}
            alt={photograph.alt}
            width={photograph.width ?? 900}
            height={photograph.height ?? 1200}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            onError={() => setFailedSource(source)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-5 bg-linear-to-br from-surface-elevated via-surface to-background p-6">
            <div className="flex aspect-square w-1/2 items-center justify-center rounded-full border border-primary/40 bg-primary/10">
              <span
                className="font-heading text-4xl font-bold text-accent lg:text-6xl"
                aria-hidden="true"
              >
                {initials}
              </span>
            </div>

            <p className="text-sm font-medium text-secondary">{name}</p>
          </div>
        )}
      </div>
    </div>
  );
}
