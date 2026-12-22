import type { ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { animationDefaults } from "@/utils/animationVariants";

export interface StaggerContainerProps {
  children: ReactNode;
  stagger?: number;
  delayChildren?: number;
  once?: boolean;
  amount?: number;
  trigger?: "viewport" | "mount";
  className?: string;
}

export function StaggerContainer({
  children,
  stagger = animationDefaults.stagger,
  delayChildren = 0,
  once = true,
  amount = animationDefaults.viewportAmount,
  trigger = "viewport",
  className,
}: StaggerContainerProps) {
  const reducedMotion = useReducedMotion() === true;

  const variants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reducedMotion ? 0 : stagger,
        delayChildren: reducedMotion ? 0 : delayChildren,
      },
    },
  };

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
    >
      {children}
    </motion.div>
  );
}
