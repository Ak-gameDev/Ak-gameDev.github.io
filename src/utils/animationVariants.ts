import type { Variants } from "motion/react";

export type RevealDirection =
  "up" | "down" | "left" | "right" | "scale" | "fade";

export const animationDuration = {
  fast: 0.15,
  navigation: 0.2,
  normal: 0.25,
  filter: 0.3,
  slow: 0.4,
  hero: 0.6,
  counter: 1.2,
} as const;

export const animationEasing = {
  smooth: [0.22, 1, 0.36, 1] as const,
  standard: [0.4, 0, 0.2, 1] as const,
};

export const animationDefaults = {
  distance: 24,
  stagger: 0.08,
  viewportAmount: 0.15,
} as const;

export function createRevealVariants(
  direction: RevealDirection = "up",
  distance: number = animationDefaults.distance,
  reducedMotion = false,
): Variants {
  const visible = {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
  };

  if (reducedMotion) {
    return {
      hidden: visible,
      visible,
    };
  }

  const hiddenStates = {
    up: { opacity: 0, y: distance },
    down: { opacity: 0, y: -distance },
    left: { opacity: 0, x: -distance },
    right: { opacity: 0, x: distance },
    scale: { opacity: 0, scale: 0.94 },
    fade: { opacity: 0 },
  };

  return {
    hidden: hiddenStates[direction],
    visible,
  };
}

export const pageVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 8,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
  exit: {
    opacity: 0,
  },
};
