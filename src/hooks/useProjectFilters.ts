import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import type { Project, ProjectFilter } from "@/types";

import {
  filterProjects,
  getProjectFilterOptions,
  isProjectFilter,
} from "@/utils/projectUtils";

export function useProjectFilters(projectList: readonly Project[]) {
  const [searchParams, setSearchParams] = useSearchParams();

  const requestedFilter = searchParams.get("category");

  const activeFilter: ProjectFilter = isProjectFilter(requestedFilter)
    ? requestedFilter
    : "all";

  const filterOptions = useMemo(
    () => getProjectFilterOptions(projectList),
    [projectList],
  );

  const filteredProjects = useMemo(
    () => filterProjects(projectList, activeFilter),
    [projectList, activeFilter],
  );

  function selectFilter(filter: ProjectFilter) {
    if (filter === activeFilter) {
      return;
    }

    setSearchParams(
      (currentParams) => {
        const nextParams = new URLSearchParams(currentParams);

        if (filter === "all") {
          nextParams.delete("category");
        } else {
          nextParams.set("category", filter);
        }

        return nextParams;
      },
      { preventScrollReset: true },
    );
  }

  function resetFilters() {
    setSearchParams(
      (currentParams) => {
        const nextParams = new URLSearchParams(currentParams);

        nextParams.delete("category");

        return nextParams;
      },
      { preventScrollReset: true },
    );
  }

  return {
    activeFilter,
    filterOptions,
    filteredProjects,
    totalCount: projectList.length,
    filteredCount: filteredProjects.length,
    hasActiveFilter: activeFilter !== "all",
    selectFilter,
    resetFilters,
  };
}
