import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  animationDefaults,
  animationDuration,
  animationEasing,
  createRevealVariants,
  type RevealDirection,
} from "@/utils/animationVariants";

export interface StaggerItemProps {
  children: ReactNode;
  direction?: RevealDirection;
  duration?: number;
  distance?: number;
  className?: string;
}

export function StaggerItem({
  children,
  direction = "up",
  duration = animationDuration.slow,
  distance = animationDefaults.distance,
  className,
}: StaggerItemProps) {
  const reducedMotion = useReducedMotion() === true;

  return (
    <motion.div
      className={className}
      variants={createRevealVariants(direction, distance, reducedMotion)}
      transition={{
        duration: reducedMotion ? 0 : duration,
        ease: animationEasing.smooth,
      }}
    >
      {children}
    </motion.div>
  );
}
