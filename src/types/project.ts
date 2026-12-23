import type { DateRange, ExternalLink, ImageAsset, Platform } from "./common";

export type ProjectCategory =
  "professional" | "personal" | "tool" | "open-source" | "prototype";

export type ProjectStatus =
  "released" | "completed" | "in-development" | "on-hold" | "archived";

export type VideoSource = "local" | "youtube" | "vimeo" | "external";

export interface ProjectVideo {
  id: string;
  title: string;
  source: VideoSource;
  url: string;
  poster?: ImageAsset;
  caption?: string;
  captionsPath?: string;
}

export interface ProjectFeature {
  id: string;
  title: string;
  description: string;
  iconKey?: string;
}

export interface TechnicalChallenge {
  id: string;
  title: string;
  challenge: string;
  solution: string;
  result?: string;
}

export interface ProjectLink extends ExternalLink {
  type:
    | "website"
    | "source-code"
    | "play-store"
    | "app-store"
    | "steam"
    | "demo"
    | "other";
}

export interface Project {
  id: string;
  slug: string;

  title: string;
  shortDescription: string;
  overview: string[];

  category: ProjectCategory;
  status: ProjectStatus;

  featured: boolean;
  featuredOrder?: number;
  displayOrder?: number;

  thumbnail: ImageAsset;
  coverImage?: ImageAsset;

  screenshots?: ImageAsset[];
  videos?: ProjectVideo[];

  technologyIds: string[];
  platforms?: Platform[];

  role: string;
  teamSize?: number;
  duration?: DateRange;

  responsibilities: string[];
  features?: ProjectFeature[];
  challenges?: TechnicalChallenge[];
  achievements?: string[];

  links?: ProjectLink[];
}

export type ProjectFilter = "all" | ProjectCategory;

export interface ProjectFilterOption {
  value: ProjectFilter;
  label: string;
  count: number;
}
