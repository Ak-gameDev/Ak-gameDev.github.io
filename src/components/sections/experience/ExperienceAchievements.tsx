import { Trophy } from "lucide-react";

interface ExperienceAchievementsProps {
  achievements: readonly string[];
}

export function ExperienceAchievements({
  achievements,
}: ExperienceAchievementsProps) {
  if (achievements.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4 rounded-card border border-success/20 bg-success/5 p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-button bg-success/10 text-success">
          <Trophy size={22} aria-hidden="true" />
        </div>

        <h4 className="font-heading text-base font-semibold text-success">
          Key Achievements
        </h4>
      </div>

      <ul className="space-y-3">
        {achievements.map((achievement, index) => (
          <li key={index} className="flex items-start gap-3">
            <span
              className="mt-2 size-1.5 shrink-0 rounded-full bg-success"
              aria-hidden="true"
            />

            <p className="text-sm leading-relaxed text-foreground sm:text-base">
              {achievement}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
