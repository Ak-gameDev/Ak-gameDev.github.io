import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { animationDuration, animationEasing } from "@/utils/animationVariants";

export interface MotionProviderProps {
  children: ReactNode;
}

export function MotionProvider({ children }: MotionProviderProps) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{
        duration: animationDuration.normal,
        ease: animationEasing.smooth,
      }}
    >
      {children}
    </MotionConfig>
  );
}
