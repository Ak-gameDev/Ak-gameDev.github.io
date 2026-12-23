import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ImageOff, X } from "lucide-react";

import type { ImageAsset } from "@/types";

import { assetPath } from "@/utils/assetPath";
import { cn } from "@/utils/cn";

interface ImageLightboxProps {
  images: readonly ImageAsset[];
  activeIndex: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

export function ImageLightbox({
  images,
  activeIndex,
  onIndexChange,
  onClose,
}: ImageLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);

  const [failedSource, setFailedSource] = useState<string | null>(null);

  const image = images[activeIndex];
  const source = image ? assetPath(image.src) : "";

  const hasMultipleImages = images.length > 1;

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;

    dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;

      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, []);

  function showPrevious() {
    if (hasMultipleImages) {
      onIndexChange((activeIndex - 1 + images.length) % images.length);
    }
  }

  function showNext() {
    if (hasMultipleImages) {
      onIndexChange((activeIndex + 1) % images.length);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Project image gallery"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          showPrevious();
        }

        if (event.key === "ArrowRight") {
          event.preventDefault();
          showNext();
        }
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-black/95 p-0 text-white backdrop:bg-black/80"
    >
      <div className="pointer-events-none flex min-h-full flex-col gap-4 p-4 sm:p-6">
        <div className="pointer-events-auto flex items-center justify-between gap-4">
          <p role="status" aria-live="polite" className="text-sm text-zinc-300">
            {activeIndex + 1} / {images.length}
          </p>

          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label="Close image viewer"
            className="inline-flex size-11 items-center justify-center rounded-button border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X size={24} aria-hidden="true" />
          </button>
        </div>

        <div className="flex min-h-0 flex-1 items-center justify-center gap-2 sm:gap-4">
          {hasMultipleImages && (
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous image"
              className="pointer-events-auto inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20"
            >
              <ChevronLeft size={24} aria-hidden="true" />
            </button>
          )}

          <div
            className="pointer-events-auto flex min-w-0 flex-1 items-center justify-center"
            onTouchStart={(event) => {
              touchStartX.current = event.touches[0].clientX;
            }}
            onTouchEnd={(event) => {
              if (touchStartX.current === null) {
                return;
              }

              const distance =
                event.changedTouches[0].clientX - touchStartX.current;

              touchStartX.current = null;

              if (distance > 50) {
                showPrevious();
              } else if (distance < -50) {
                showNext();
              }
            }}
          >
            {image && source && failedSource !== source ? (
              <img
                src={source}
                alt={image.alt}
                onError={() => setFailedSource(source)}
                className="max-h-[65dvh] max-w-full rounded-lg object-contain"
                draggable={false}
              />
            ) : (
              <div className="flex min-h-48 flex-col items-center justify-center gap-4 text-zinc-400">
                <ImageOff size={40} aria-hidden="true" />

                <p className="text-center text-sm">Image unavailable</p>
              </div>
            )}
          </div>

          {hasMultipleImages && (
            <button
              type="button"
              onClick={showNext}
              aria-label="Next image"
              className="pointer-events-auto inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20"
            >
              <ChevronRight size={24} aria-hidden="true" />
            </button>
          )}
        </div>

        {image && (
          <p className="pointer-events-auto mx-auto max-w-3xl text-center text-sm text-zinc-300">
            {image.caption ?? image.alt}
          </p>
        )}

        {hasMultipleImages && (
          <div className="pointer-events-auto flex shrink-0 justify-center">
            <div className="flex max-w-full gap-2 overflow-x-auto p-2">
              {images.map((thumbnail, index) => (
                <button
                  key={`${thumbnail.src}-${index}`}
                  type="button"
                  onClick={() => onIndexChange(index)}
                  aria-label={`View image ${index + 1}: ${thumbnail.alt}`}
                  aria-pressed={index === activeIndex}
                  className={cn(
                    "h-14 w-20 shrink-0 overflow-hidden rounded-button border-2 transition-colors sm:h-16 sm:w-24",
                    index === activeIndex
                      ? "border-accent"
                      : "border-transparent opacity-60 hover:opacity-100",
                  )}
                >
                  <img
                    src={assetPath(thumbnail.src)}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
