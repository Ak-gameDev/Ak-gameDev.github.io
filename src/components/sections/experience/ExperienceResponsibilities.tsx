import { CircleCheck } from "lucide-react";

interface ExperienceResponsibilitiesProps {
  responsibilities: readonly string[];
}

export function ExperienceResponsibilities({
  responsibilities,
}: ExperienceResponsibilitiesProps) {
  if (responsibilities.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <h4 className="font-heading text-base font-semibold text-foreground">
        Key Responsibilities
      </h4>

      <ul className="space-y-3">
        {responsibilities.map((responsibility, index) => (
          <li key={index} className="flex items-start gap-3">
            <CircleCheck
              size={18}
              className="mt-1 shrink-0 text-accent"
              aria-hidden="true"
            />

            <p className="text-sm leading-relaxed text-secondary sm:text-base">
              {responsibility}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
