export type SocialPlatform =
  "github" | "linkedin" | "email" | "youtube" | "itch-io" | "website" | "other";

export type SocialPlacement = "hero" | "contact" | "footer";

export interface SocialLink {
  id: string;
  platform: SocialPlatform;

  label: string;
  url: string;
  iconKey?: string;

  placements: SocialPlacement[];

  openInNewTab?: boolean;
  displayOrder?: number;
}
