import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

import { isSectionId } from "@/utils/navigationUtils";

export function ScrollManager() {
  const { pathname, search, key } = useLocation();

  const previousPathname = useRef<string | null>(null);

  useEffect(() => {
    const isPageChange = previousPathname.current !== pathname;

    previousPathname.current = pathname;

    if (pathname !== "/" && !isPageChange) {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      const params = new URLSearchParams(search);
      const sectionId = params.get("section");

      if (pathname === "/" && isSectionId(sectionId)) {
        const section = document.getElementById(sectionId);

        if (section) {
          const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
          ).matches;

          section.scrollIntoView({
            behavior: prefersReducedMotion ? "instant" : "smooth",
            block: "start",
          });

          return;
        }
      }

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant",
      });
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [pathname, search, key]);

  return null;
}
