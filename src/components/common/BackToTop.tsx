import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp } from "lucide-react";

import { useScrolled } from "@/hooks/useScrolled";

interface BackToTopProps {
  threshold?: number;
}

export function BackToTop({ threshold = 500 }: BackToTopProps) {
  const isVisible = useScrolled(threshold);
  const shouldReduceMotion = useReducedMotion();

  function scrollToTop() {
    const mainContent = document.getElementById("main-content");

    mainContent?.focus({ preventScroll: true });

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: shouldReduceMotion ? "instant" : "smooth",
    });
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          aria-label="Back to top"
          title="Back to top"
          onClick={scrollToTop}
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 12,
            scale: shouldReduceMotion ? 1 : 0.9,
          }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 12,
            scale: shouldReduceMotion ? 1 : 0.9,
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.25,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex size-12 items-center justify-center rounded-button border border-primary/30 bg-primary-hover text-white shadow-lg transition-colors duration-150 hover:bg-indigo-700 lg:right-[max(2rem,env(safe-area-inset-right))] lg:bottom-[max(2rem,env(safe-area-inset-bottom))]"
        >
          <ArrowUp size={22} strokeWidth={2} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
