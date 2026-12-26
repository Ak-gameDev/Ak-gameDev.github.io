import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  animationDuration,
  animationEasing,
  pageVariants,
} from "@/utils/animationVariants";

export interface PageTransitionProps {
  children: ReactNode;
  className?: string;
}

export function PageTransition({ children, className }: PageTransitionProps) {
  const reducedMotion = useReducedMotion() === true;

  return (
    <motion.div
      className={className}
      variants={pageVariants}
      initial={reducedMotion ? false : "hidden"}
      animate="visible"
      exit={reducedMotion ? undefined : "exit"}
      transition={{
        duration: reducedMotion ? 0 : animationDuration.normal,
        ease: animationEasing.smooth,
      }}
    >
      {children}
    </motion.div>
  );
}
