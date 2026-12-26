import { ChevronDown } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { NavigationLink } from "@/components/common";

export function ScrollIndicator() {
  const reducedMotion = useReducedMotion();

  return (
    <NavigationLink
      target={{ type: "section", sectionId: "about" }}
      ariaLabel="Scroll to About Me section"
      className="group mx-auto flex w-fit flex-col items-center gap-2 rounded-button px-4 py-2 text-muted transition-colors duration-200 hover:text-accent"
    >
      <span className="text-xs font-medium tracking-widest text-secondary uppercase">
        Scroll to explore
      </span>

      <motion.span
        animate={reducedMotion ? { y: 0 } : { y: [0, 5, 0] }}
        transition={{
          duration: 1.5,
          repeat: reducedMotion ? 0 : 2,
          ease: "easeInOut",
        }}
        aria-hidden="true"
      >
        <ChevronDown size={22} />
      </motion.span>
    </NavigationLink>
  );
}
