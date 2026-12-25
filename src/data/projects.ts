import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "albastini",
    slug: "albastini",
    title: "Albastini Card Game",

    shortDescription:
      "Albastini is a Swahili-inspired trick-taking card game where players win rounds by playing a higher card in the lead suit or cutting in with a trump card to rack up the most points. ",

    category: "professional",
    status: "released",

    featured: true,
    featuredOrder: 1,
    displayOrder: 1,

    thumbnail: {
      src: "images/projects/albastini/thumbnail.webp",
      alt: "Albastini gameplay preview",
      width: 1280,
      height: 720,
    },

    coverImage: {
      src: "images/projects/albastini/thumbnail.webp",
      alt: "Albastini game cover",
      width: 1920,
      height: 1080,
    },

    overview: [
      "Albastini is a Swahili-inspired trick-taking card game where players win rounds by playing a higher card in the lead suit or cutting in with a trump card to rack up the most points. ",
      "The project focuses on responsive gameplay, smooth animations, engaging level progression and optimized performance across mobile devices.",
    ],

    technologyIds: [
      "unity",
      "csharp",
      "2d-games",
      "firebase",
      "optimization",
      "android",
      "ios",
      "ad-mob",
    ],

    platforms: ["Android", "iOS"],

    role: "Unity Game Developer",

    teamSize: 2,

    duration: {
      startDate: "2023-01",
      endDate: "2023-08",
    },

    responsibilities: [
      "Developed and maintained core gameplay mechanics.",
      "Implemented new gameplay features and level objectives.",
      "Optimized game performance and memory utilization.",
      "Collaborated with backend and QA teams to improve gameplay quality.",
    ],

    features: [
      {
        id: "real-time-multiplayer",
        title: "Real-Time Multiplayer",
        description:
          "Online multiplayer card gameplay with synchronized player actions and game states.",
        iconKey: "network",
      },
      {
        id: "card-gameplay",
        title: "Interactive Card Gameplay",
        description:
          "Engaging card gameplay featuring dynamic card distribution, hand management, card selection and rule-based gameplay validation.",
        iconKey: "gamepad",
      },
      {
        id: "performance-optimization",
        title: "Performance Optimization",
        description:
          "Optimized card rendering, memory management and gameplay systems for smooth mobile performance.",
        iconKey: "gauge",
      },
    ],

    achievements: [
      "Improved gameplay responsiveness and stability.",
      "Reduced unnecessary runtime memory allocations.",
      "Improved maintainability of core gameplay systems.",
    ],

    screenshots: [
      {
        src: "images/projects/albastini/home.webp",
        alt: "Albastini home screen",
        caption: "Home Screen",
      },
      {
        src: "images/projects/albastini/gameplay.webp",
        alt: "Albastini gameplay screen",
        caption: "Core Gameplay",
      },
      {
        src: "images/projects/albastini/level-complete.webp",
        alt: "Albastini level completion screen",
        caption: "Level Completion",
      },
    ],

    videos: [
      {
        id: "gameplay-trailer",
        title: "Official Gameplay Trailer",
        source: "youtube",
        url: "https://www.youtube.com/watch?v=5TNIPNWbLh4",

        poster: {
          src: "images/projects/albastini/thumbnail.webp",
          alt: "Albastini video preview",
        },

        caption: "Watch the core gameplay mechanics and features in action.",
      },
    ],

    links: [
      {
        label: "Google Play Store",
        url: "https://play.google.com/store/apps/details?id=com.albastini",
        type: "play-store",
      },
      {
        label: "Apple App Store",
        url: "https://apps.apple.com/us/app/albastini-card-game/id6503353510",
        type: "app-store",
      },
    ],
  },
];
