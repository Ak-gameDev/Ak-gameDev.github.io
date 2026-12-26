import type { Experience } from "@/types";

export const experience: Experience[] = [
  {
    id: "chetu",
    company: "Chetu India Pvt Ltd",
    designation: "Software Engineer (Unity)",
    location: "Noida, Uttar Pradesh, India",

    companyLogo: {
      src: "images/companies/chetu.webp",
      alt: "Chetu company logo",
    },

    period: {
      startDate: "2026-05",
      endDate: "2026-11",
    },

    description:
      "Worked on a cross-platform automotive mobile application involving custom hardware communication and firmware management.",

    responsibilities: [
      "Developed a cross-platform mobile application for Android and iOS to communicate with custom automotive hardware using Bluetooth Low Energy.",
      "Implemented BLE connectivity for controlling custom vehicle circuits through the mobile application.",
      "Developed a persistent BLE connection module to maintain and restore connectivity across application relaunches.",
      "Integrated Over-the-Air firmware updates, enabling users to update hardware firmware directly from their smartphones.",
    ],

    technologyIds: ["unity", "ble", "ota", "android", "ios"],
  },
  {
    id: "madovergames",
    company: "MadOverGames",
    designation: "Game Developer",
    location: "Mohali, Punjab, India",

    companyLogo: {
      src: "images/companies/madovergames.webp",
      alt: "Madovergames company logo",
    },

    period: {
      startDate: "2024-11",
      endDate: "2026-05",
    },

    description:
      "Worked on Unity-based 2D Bubble Shooter games, focusing on gameplay development, performance and player engagement.",

    responsibilities: [
      "Developed and deployed Unity-based 2D Bubble Shooter games.",
      "Collaborated with design and QA teams to deliver smooth gaming experiences across multiple platforms.",
      "Implemented user feedback and analytics-driven improvements to enhance player retention and satisfaction.",
      "Introduced new in-game events and features to improve user engagement and session duration.",
    ],

    technologyIds: ["unity", "2d-games", "optimization", "live-events"],
  },
  {
    id: "deftsoft",
    company: "DeftSoft",
    designation: "Unity 3D Game Developer",
    location: "Mohali, Punjab, India",

    companyLogo: {
      src: "images/companies/deftsoft.webp",
      alt: "Deftsoft company logo",
    },

    period: {
      startDate: "2022-06",
      endDate: "2024-10",
    },

    description:
      "Developed multiple 2D games, real-time multiplayer systems and third-party SDK integrations.",

    responsibilities: [
      "Led the development of multiple 2D games using Unity and C#, from concept to deployment.",
      "Integrated multiplayer functionality using Socket.IO and Firebase Realtime Database.",
      "Designed and implemented UI/UX features to enhance player engagement and accessibility.",
      "Integrated Firebase Analytics and AppsFlyer SDK for user behavior tracking and marketing attribution.",
      "Improved game stability through performance optimization and code refactoring.",
    ],

    achievements: [
      "Reduced crash rates by 20% through performance optimization and code refactoring.",
    ],

    technologyIds: [
      "unity",
      "csharp",
      "2d-games",
      "multiplayer",
      "socket-io",
      "firebase-realtime",
      "firebase-analytics",
      "appsflyer",
      "ui-ux",
      "optimization",
      "refactoring",
    ],
  },
];
