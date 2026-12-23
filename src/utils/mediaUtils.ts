import type { ProjectVideo } from "@/types";

export function getSafeExternalUrl(value: string): string | undefined {
  try {
    const url = new URL(value);

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return undefined;
    }

    return url.href;
  } catch {
    return undefined;
  }
}

export function getYouTubeVideoId(value: string): string | undefined {
  try {
    const url = new URL(value);
    const hostname = url.hostname.toLowerCase();

    let videoId: string | null = null;

    if (hostname === "youtu.be") {
      videoId = url.pathname.split("/")[1];
    } else if (
      [
        "youtube.com",
        "www.youtube.com",
        "m.youtube.com",
        "www.youtube-nocookie.com",
      ].includes(hostname)
    ) {
      if (url.pathname === "/watch") {
        videoId = url.searchParams.get("v");
      } else if (/^\/(embed|shorts|live)\//.test(url.pathname)) {
        videoId = url.pathname.split("/")[2];
      }
    }

    return videoId && /^[a-zA-Z0-9_-]{11}$/.test(videoId) ? videoId : undefined;
  } catch {
    return undefined;
  }
}

export function getVimeoVideoId(value: string): string | undefined {
  try {
    const url = new URL(value);
    const hostname = url.hostname.toLowerCase();

    if (
      !["vimeo.com", "www.vimeo.com", "player.vimeo.com"].includes(hostname)
    ) {
      return undefined;
    }

    const match = url.pathname.match(/^\/(?:video\/)?(\d+)\/?$/);

    return match?.[1];
  } catch {
    return undefined;
  }
}

export function getVideoEmbedUrl(video: ProjectVideo): string | undefined {
  if (video.source === "youtube") {
    const videoId = getYouTubeVideoId(video.url);

    return videoId
      ? `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=0&playsinline=1`
      : undefined;
  }

  if (video.source === "vimeo") {
    const videoId = getVimeoVideoId(video.url);

    return videoId
      ? `https://player.vimeo.com/video/${videoId}?autoplay=0&dnt=1`
      : undefined;
  }

  return undefined;
}
