import type { ProfileStatistic, StatisticId } from "@/types";

import { profile } from "@/data/profile";
import { getTechnologyCount } from "@/utils/technologyUtils";

const statisticOrder: StatisticId[] = [
  "experience",
  "projects",
  "technologies",
  "platforms",
];

export function getProfileStatistics(): ProfileStatistic[] {
  const statistics = new Map<StatisticId, ProfileStatistic>();

  profile.statistics.forEach((statistic) => {
    statistics.set(statistic.id, statistic);
  });

  const technologyCount = getTechnologyCount();

  if (technologyCount > 0) {
    statistics.set("technologies", {
      id: "technologies",
      label: "Technologies in Toolkit",
      value: technologyCount,
      iconKey: "code",
    });
  }

  return statisticOrder
    .map((id) => statistics.get(id))
    .filter(
      (statistic): statistic is ProfileStatistic => statistic !== undefined,
    );
}
