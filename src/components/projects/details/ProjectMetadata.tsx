import {
  CalendarDays,
  MonitorSmartphone,
  UserRound,
  Users,
} from "lucide-react";

import type { ReactNode } from "react";
import type { Project } from "@/types";

import { Card } from "@/components/common";

import {
  formatDateRange,
  formatDuration,
  getDurationInMonths,
} from "@/utils/dateUtils";

interface ProjectMetadataProps {
  project: Project;
}

interface MetadataItem {
  id: string;
  label: string;
  value: string;
  icon: ReactNode;
}

export function ProjectMetadata({ project }: ProjectMetadataProps) {
  const items: MetadataItem[] = [];

  if (project.role) {
    items.push({
      id: "role",
      label: "My Role",
      value: project.role,
      icon: <UserRound size={22} aria-hidden="true" />,
    });
  }

  if (project.duration) {
    const dateRange = formatDateRange(
      project.duration.startDate,
      project.duration.endDate,
    );
    const duration = formatDuration(
      getDurationInMonths(project.duration.startDate, project.duration.endDate),
    );

    items.push({
      id: "duration",
      label: "Duration",
      value: `${dateRange} (${duration})`,
      icon: <CalendarDays size={22} aria-hidden="true" />,
    });
  }

  if (project.teamSize && project.teamSize > 0) {
    items.push({
      id: "team",
      label: "Team Size",
      value: `${project.teamSize} ${project.teamSize === 1 ? "member" : "members"}`,
      icon: <Users size={22} aria-hidden="true" />,
    });
  }

  if (project.platforms?.length) {
    items.push({
      id: "platforms",
      label: "Platforms",
      value: project.platforms.join(", "),
      icon: <MonitorSmartphone size={22} aria-hidden="true" />,
    });
  }

  if (items.length === 0) {
    return null;
  }

  return (
    <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <Card key={item.id} padding="md" className="flex h-full flex-col gap-3">
          <div className="flex size-11 items-center justify-center rounded-button border border-primary/20 bg-primary/10 text-accent">
            {item.icon}
          </div>

          <dt className="text-sm text-secondary">{item.label}</dt>

          <dd className="font-heading text-base font-semibold text-foreground">
            {item.value}
          </dd>
        </Card>
      ))}
    </dl>
  );
}
