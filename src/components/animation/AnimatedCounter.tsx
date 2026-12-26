import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { animationDuration, animationEasing } from "@/utils/animationVariants";
import { cn } from "@/utils/cn";

export interface AnimatedCounterProps {
  value: number;
  from?: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function AnimatedCounter({
  value,
  from = 0,
  duration = animationDuration.counter,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const reducedMotion = useReducedMotion() === true;

  const count = useMotionValue(reducedMotion ? value : from);

  const precision = Math.min(20, Math.max(0, Math.trunc(decimals)));

  const formattedValue = useTransform(count, (latest) => {
    return `${prefix}${latest.toFixed(precision)}${suffix}`;
  });

  useEffect(() => {
    if (reducedMotion) {
      count.set(value);
      return;
    }

    if (!isInView) {
      count.set(from);
      return;
    }

    const controls = animate(count, value, {
      duration,
      ease: animationEasing.smooth,
    });

    return () => controls.stop();
  }, [count, value, from, duration, isInView, reducedMotion]);

  return (
    <span ref={ref} className={cn("inline-block tabular-nums", className)}>
      <span className="sr-only">
        {prefix}
        {value.toFixed(precision)}
        {suffix}
      </span>

      <motion.span aria-hidden="true">{formattedValue}</motion.span>
    </span>
  );
}
