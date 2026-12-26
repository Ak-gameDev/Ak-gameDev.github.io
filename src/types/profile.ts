import type { AvailabilityStatus, ImageAsset } from "./common";

export type StatisticId =
  "experience" | "projects" | "technologies" | "platforms";

export interface ProfileStatistic {
  id: StatisticId;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  iconKey?: string;
}

export interface ProfileStrength {
  id: string;
  title: string;
  description: string;
  iconKey?: string;
}

export interface Profile {
  fullName: string;
  displayName: string;
  initials: string;

  designation: string;
  tagline: string;
  introduction: string;
  biography: string[];

  photograph?: ImageAsset;

  email: string;
  location?: string;

  resumePath?: string;

  availability: AvailabilityStatus;
  availabilityLabel?: string;

  statistics: ProfileStatistic[];
  strengths: ProfileStrength[];
}
