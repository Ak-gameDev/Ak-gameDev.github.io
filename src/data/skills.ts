import type { SkillCategory } from "@/types";

export const skills: SkillCategory[] = [
  {
    id: "core-expertise",
    title: "Core Expertise",
    description:
      "Technologies and disciplines at the center of my development experience.",
    iconKey: "gamepad",
    technologyIds: [
      "unity",
      "csharp",
      "2d-games",
      "3d-games",
      "multiplayer",
      "firebase",
    ],
    featured: true,
    displayOrder: 1,
  },
  {
    id: "programming",
    title: "Programming Languages",
    iconKey: "code",
    technologyIds: ["csharp", "cpp", "c"],
    displayOrder: 2,
  },
  {
    id: "networking",
    title: "Networking & Backend",
    iconKey: "network",
    technologyIds: [
      "socket-io",
      "socket-programming",
      "firebase",
      "firebase-realtime",
      "ble",
      "ota",
    ],
    displayOrder: 3,
  },
  {
    id: "analytics",
    title: "Analytics & Monetization",
    iconKey: "analytics",
    technologyIds: ["firebase-analytics", "appsflyer", "admob", "iap"],
    displayOrder: 4,
  },
  {
    id: "tools",
    title: "Tools & Version Control",
    iconKey: "wrench",
    technologyIds: ["visual-studio", "git"],
    displayOrder: 5,
  },
  {
    id: "performance",
    title: "Performance & Quality",
    iconKey: "gauge",
    technologyIds: [
      "optimization",
      "profiling",
      "unit-testing",
      "anr-handling",
      "crash-handling",
      "refactoring",
    ],
    displayOrder: 6,
  },
  {
    id: "platforms",
    title: "Platforms & Integrations",
    iconKey: "smartphone",
    technologyIds: [
      "android",
      "ios",
      "windows",
      "google-signin",
      "facebook-signin",
      "ai-integration",
    ],
    displayOrder: 7,
  },
];
