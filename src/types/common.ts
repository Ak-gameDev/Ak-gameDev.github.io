export type AvailabilityStatus = "available" | "limited" | "unavailable";

export type Platform =
  | "Windows"
  | "macOS"
  | "Linux"
  | "Android"
  | "iOS"
  | "Web"
  | "Console"
  | "VR"
  | "AR"
  | "Other";

export interface ImageAsset {
  src: string;
  alt?: string;
  caption?: string;
  width?: number;
  height?: number;
}

export interface ExternalLink {
  label: string;
  url: string;
}

export interface DateRange {
  startDate: string;
  endDate?: string;
}

export interface Technology {
  id: string;
  name: string;
  iconKey?: string;
  color?: string;
}
