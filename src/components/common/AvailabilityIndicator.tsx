import { Badge, type BadgeVariant } from "./Badge";
import { cn } from "@/utils/cn";

export type AvailabilityStatus = "available" | "limited" | "unavailable";

export interface AvailabilityIndicatorProps {
  status?: AvailabilityStatus;
  label?: string;
  animated?: boolean;
  className?: string;
}

const statuses: Record<
  AvailabilityStatus,
  { label: string; variant: BadgeVariant; color: string }
> = {
  available: {
    label: "Open to opportunities",
    variant: "success",
    color: "bg-success",
  },
  limited: {
    label: "Limited availability",
    variant: "warning",
    color: "bg-warning",
  },
  unavailable: {
    label: "Currently unavailable",
    variant: "default",
    color: "bg-muted",
  },
};

export function AvailabilityIndicator({
  status = "available",
  label,
  animated = true,
  className,
}: AvailabilityIndicatorProps) {
  const configuration = statuses[status];

  return (
    <Badge
      variant={configuration.variant}
      size="md"
      className={className}
      icon={
        <span className="relative flex size-2.5">
          {animated && status === "available" && (
            <span
              className={cn(
                "absolute inline-flex size-full rounded-full opacity-60",
                "motion-safe:animate-ping",
                configuration.color,
              )}
            />
          )}

          <span
            className={cn(
              "relative inline-flex size-2.5 rounded-full",
              configuration.color,
            )}
          />
        </span>
      }
    >
      {label ?? configuration.label}
    </Badge>
  );
}
