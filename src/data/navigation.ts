import type { NavigationItem } from "@/types";
import { siteConfig } from "./siteConfig";

export const navigation: NavigationItem[] = [
  {
    id: "home",
    label: "Home",
    target: { type: "section", sectionId: "home" },
    placements: ["navbar", "mobile", "footer"],
    displayOrder: 1,
  },
  {
    id: "about",
    label: "About",
    target: { type: "section", sectionId: "about" },
    placements: ["navbar", "mobile", "footer"],
    displayOrder: 2,
  },
  {
    id: "projects",
    label: "Projects",
    target: { type: "section", sectionId: "projects" },
    placements: ["navbar", "mobile", "footer"],
    displayOrder: 3,
  },
  {
    id: "skills",
    label: "Skills",
    target: { type: "section", sectionId: "skills" },
    placements: ["navbar", "mobile", "footer"],
    displayOrder: 4,
  },
  {
    id: "experience",
    label: "Experience",
    target: { type: "section", sectionId: "experience" },
    placements: ["navbar", "mobile", "footer"],
    displayOrder: 5,
  },
  {
    id: "contact",
    label: "Contact",
    target: { type: "section", sectionId: "contact" },
    placements: ["navbar", "mobile", "footer"],
    displayOrder: 6,
  },
  {
    id: "all-projects",
    label: "All Projects",
    target: { type: "route", path: "/projects" },
    placements: ["footer"],
    displayOrder: 7,
  },
  {
    id: "resume",
    label: "Resume",
    target: {
      type: "download",
      path: siteConfig.assets.resume,
      fileName: "Amit_Kumar_Resume.pdf",
    },
    placements: ["navbar", "mobile", "footer"],
    iconKey: "download",
    displayOrder: 8,
  },
];
