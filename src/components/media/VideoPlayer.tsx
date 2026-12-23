import { useState } from "react";
import { ExternalLink, Play, VideoOff } from "lucide-react";

import type { ProjectVideo } from "@/types";

import { assetPath } from "@/utils/assetPath";
import { getSafeExternalUrl, getVideoEmbedUrl } from "@/utils/mediaUtils";

interface VideoPlayerProps {
  video: ProjectVideo;
}

export function VideoPlayer({ video }: VideoPlayerProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const embedUrl = getVideoEmbedUrl(video);
  const externalUrl = getSafeExternalUrl(video.url);

  const poster = video.poster ? assetPath(video.poster.src) : undefined;

  const providerName = video.source === "youtube" ? "YouTube" : "Vimeo";

  return (
    <figure className="overflow-hidden rounded-card border border-border bg-surface">
      <div className="relative aspect-video overflow-hidden bg-black">
        {video.source === "local" && !failed ? (
          <video
            controls
            playsInline
            preload="none"
            poster={poster}
            onError={() => setFailed(true)}
            className="h-full w-full object-contain"
          >
            <source src={assetPath(video.url)} type="video/mp4" />
            {video.captionsPath && (
              <track
                kind="captions"
                src={assetPath(video.captionsPath)}
                srcLang="en"
                label="English"
              />
            )}
            Your browser does not support HTML video playback.
          </video>
        ) : embedUrl && loaded ? (
          <iframe
            src={embedUrl}
            title={video.title}
            loading="lazy"
            allow="encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="h-full w-full border-0"
          />
        ) : embedUrl ? (
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="group relative flex h-full w-full flex-col items-center justify-center gap-3 overflow-hidden p-4 text-center"
          >
            {poster && (
              <img
                src={poster}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-40"
              />
            )}

            <div className="relative flex size-16 items-center justify-center rounded-full bg-primary-hover text-white transition-transform duration-250 motion-safe:group-hover:scale-105">
              <Play size={28} aria-hidden="true" />
            </div>

            <span className="relative font-medium text-white">Load Video</span>

            <span className="relative text-xs text-zinc-300">
              Connect to {providerName}
            </span>
          </button>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
            <VideoOff size={36} className="text-muted" aria-hidden="true" />

            <p className="text-sm text-secondary">
              {video.source === "external"
                ? "This video is hosted externally."
                : "Video playback is unavailable."}
            </p>

            {externalUrl && (
              <a
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-button border border-border px-4 text-sm font-medium text-accent hover:border-primary"
              >
                Open Video
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>

      <figcaption className="space-y-2 p-5">
        <h3 className="font-heading text-lg font-semibold text-foreground">
          {video.title}
        </h3>

        {video.caption && (
          <p className="text-sm leading-relaxed text-secondary">
            {video.caption}
          </p>
        )}

        {embedUrl && externalUrl && (
          <a
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-sm text-accent hover:underline"
          >
            Watch on {providerName}
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        )}
      </figcaption>
    </figure>
  );
}
