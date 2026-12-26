import { experience } from "@/data/experience";

import type { EmploymentType, Experience, WorkMode } from "@/types";

const employmentTypeLabels: Record<EmploymentType, string> = {
  "full-time": "Full-time",
  "part-time": "Part-time",
  contract: "Contract",
  freelance: "Freelance",
  internship: "Internship",
};

const workModeLabels: Record<WorkMode, string> = {
  "on-site": "On-site",
  remote: "Remote",
  hybrid: "Hybrid",
};

export function getAllExperience(): Experience[] {
  return [...experience].sort((first, second) =>
    second.period.startDate.localeCompare(first.period.startDate),
  );
}

export function getExperienceById(id: string): Experience | undefined {
  return experience.find((item) => item.id === id);
}

export function getLatestExperience(): Experience | undefined {
  return getAllExperience()[0];
}

export function isCurrentExperience(item: Experience): boolean {
  return !item.period.endDate;
}

export function getCurrentExperience(): Experience[] {
  return getAllExperience().filter(isCurrentExperience);
}

export function getEmploymentTypeLabel(type: EmploymentType): string {
  return employmentTypeLabels[type];
}

export function getWorkModeLabel(mode: WorkMode): string {
  return workModeLabels[mode];
}

export function getExperienceCount(): number {
  return experience.length;
}

export function getCompanyCount(): number {
  return new Set(experience.map((item) => item.company.trim().toLowerCase()))
    .size;
}
