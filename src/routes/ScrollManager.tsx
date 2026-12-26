import { useEffect, useRef } from "react";

import { useLocation } from "react-router-dom";

import { isSectionId } from "@/utils/navigationUtils";

export function ScrollManager() {
  const { pathname, search, key } = useLocation();

  const previousPathname = useRef<string | null>(null);

  useEffect(() => {
    const isPageChange = previousPathname.current !== pathname;

    if (pathname !== "/" && !isPageChange) {
      return;
    }

    const frameId = window.requestAnimationFrame(() => {
      previousPathname.current = pathname;

      const shouldReduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (pathname === "/") {
        const section = new URLSearchParams(search).get("section");

        if (isSectionId(section)) {
          const target = document.getElementById(section);

          if (target) {
            target.scrollIntoView({
              behavior:
                shouldReduceMotion || isPageChange ? "instant" : "smooth",
              block: "start",
            });

            return;
          }
        }
      }

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant",
      });
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [pathname, search, key]);

  return null;
}
