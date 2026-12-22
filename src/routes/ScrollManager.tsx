import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { isSectionId } from "@/utils/navigationUtils";

export function ScrollManager() {
  const { pathname, search, key } = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(search);
    const section = params.get("section");

    const frameId = window.requestAnimationFrame(() => {
      if (pathname === "/" && isSectionId(section)) {
        const element = document.getElementById(section);

        if (element) {
          const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
          ).matches;

          element.scrollIntoView({
            behavior: reducedMotion ? "instant" : "smooth",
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

    return () => window.cancelAnimationFrame(frameId);
  }, [pathname, search, key]);

  return null;
}
