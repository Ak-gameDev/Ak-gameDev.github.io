import type { DateRange, ImageAsset } from "./common";

export type EmploymentType =
  "full-time" | "part-time" | "contract" | "freelance" | "internship";

export type WorkMode = "on-site" | "remote" | "hybrid";

export interface Experience {
  id: string;

  company: string;
  companyLogo?: ImageAsset;
  companyWebsite?: string;

  designation: string;
  employmentType?: EmploymentType;

  location?: string;
  workMode?: WorkMode;

  period: DateRange;

  description?: string;
  responsibilities: string[];
  achievements?: string[];

  technologyIds: string[];
  relatedProjectIds?: string[];
}
