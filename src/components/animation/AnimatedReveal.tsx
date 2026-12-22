import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  animationDefaults,
  animationDuration,
  animationEasing,
  createRevealVariants,
  type RevealDirection,
} from "@/utils/animationVariants";

export interface AnimatedRevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  duration?: number;
  delay?: number;
  distance?: number;
  once?: boolean;
  amount?: number;
  trigger?: "viewport" | "mount";
  className?: string;
}

export function AnimatedReveal({
  children,
  direction = "up",
  duration = animationDuration.slow,
  delay = 0,
  distance = animationDefaults.distance,
  once = true,
  amount = animationDefaults.viewportAmount,
  trigger = "viewport",
  className,
}: AnimatedRevealProps) {
  const reducedMotion = useReducedMotion() === true;
  const variants = createRevealVariants(direction, distance, reducedMotion);

  return (
    <motion.div
      className={className}
      variants={variants}
      initial={reducedMotion ? false : "hidden"}
      animate={reducedMotion || trigger === "mount" ? "visible" : undefined}
      whileInView={
        !reducedMotion && trigger === "viewport" ? "visible" : undefined
      }
      viewport={{ once, amount }}
      transition={{
        duration: reducedMotion ? 0 : duration,
        delay: reducedMotion ? 0 : delay,
        ease: animationEasing.smooth,
      }}
    >
      {children}
    </motion.div>
  );
}
