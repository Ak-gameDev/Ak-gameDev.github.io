import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import type { Project } from "@/types";

import { ProjectCard } from "./ProjectCard";

interface ProjectGridProps {
  projects: readonly Project[];
}

export function ProjectGrid({ projects }: ProjectGridProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.ul
      layout={!shouldReduceMotion}
      className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      <AnimatePresence initial={false} mode="popLayout">
        {projects.map((project) => (
          <motion.li
            key={project.id}
            layout={!shouldReduceMotion}
            initial={{
              opacity: shouldReduceMotion ? 1 : 0,
              y: shouldReduceMotion ? 0 : 12,
            }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -8 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-full min-w-0"
          >
            <ProjectCard project={project} variant="standard" />
          </motion.li>
        ))}
      </AnimatePresence>
    </motion.ul>
  );
}
