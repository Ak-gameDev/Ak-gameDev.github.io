import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import type { SectionId } from "@/types";
import { isSectionId } from "@/utils/navigationUtils";

const sectionIds: SectionId[] = [
  "home",
  "about",
  "projects",
  "skills",
  "experience",
  "contact",
];

export function useActiveSection(): SectionId | null {
  const { pathname, search } = useLocation();

  const [activeSection, setActiveSection] = useState<SectionId>("home");

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0) {
      return;
    }

    let frameId = 0;

    function updateActiveSection() {
      const navbarHeight =
        document.querySelector("header")?.getBoundingClientRect().height ?? 72;
      const activationPoint = navbarHeight + window.innerHeight * 0.15;

      const documentHeight = document.documentElement.scrollHeight;
      const scrollBottom = window.scrollY + window.innerHeight;

      if (window.scrollY > 0 && scrollBottom >= documentHeight - 4) {
        setActiveSection("contact");
        return;
      }

      let currentSection: SectionId = "home";

      for (const element of elements) {
        const rect = element.getBoundingClientRect();

        if (rect.top <= activationPoint && isSectionId(element.id)) {
          currentSection = element.id;
        }
      }

      setActiveSection(currentSection);
    }

    function scheduleUpdate() {
      window.cancelAnimationFrame(frameId);

      frameId = window.requestAnimationFrame(updateActiveSection);
    }

    const observer = new IntersectionObserver(scheduleUpdate, {
      root: null,
      rootMargin: "-72px 0px -20% 0px",
      threshold: [0, 0.1, 0.5, 1],
    });

    elements.forEach((element) => observer.observe(element));

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    scheduleUpdate();

    return () => {
      observer.disconnect();

      window.cancelAnimationFrame(frameId);

      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [pathname, search]);

  if (pathname === "/projects" || pathname.startsWith("/projects/")) {
    return "projects";
  }

  return pathname === "/" ? activeSection : null;
}
