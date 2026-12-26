import type { Technology } from "@/types";

export const technologies: Technology[] = [
  // Game Development
  { id: "unity", name: "Unity", iconKey: "unity", color: "#FFFFFF" },
  { id: "2d-games", name: "2D Game Development", iconKey: "gamepad" },
  { id: "3d-games", name: "3D Game Development", iconKey: "boxes" },
  { id: "multiplayer", name: "Multiplayer Games", iconKey: "network" },
  { id: "live-events", name: "In-Game Events", iconKey: "calendar" },
  { id: "ui-ux", name: "UI/UX Implementation", iconKey: "layout" },

  // Programming Languages
  { id: "csharp", name: "C#", iconKey: "csharp", color: "#A179DC" },
  { id: "cpp", name: "C++", iconKey: "cpp", color: "#00599C" },
  { id: "c", name: "C", iconKey: "c", color: "#A8B9CC" },

  // Networking and Backend
  { id: "socket-io", name: "Socket.IO", iconKey: "socketio", color: "#FFFFFF" },
  { id: "socket-programming", name: "Socket Programming", iconKey: "network" },
  { id: "firebase", name: "Firebase", iconKey: "firebase", color: "#FFCA28" },
  {
    id: "firebase-realtime",
    name: "Firebase Realtime Database",
    iconKey: "firebase",
    color: "#FFCA28",
  },
  {
    id: "ble",
    name: "Bluetooth Low Energy",
    iconKey: "bluetooth",
    color: "#60A5FA",
  },
  { id: "ota", name: "OTA Firmware Updates", iconKey: "download" },

  // Analytics and Monetization
  {
    id: "firebase-analytics",
    name: "Firebase Analytics",
    iconKey: "firebase",
    color: "#FFCA28",
  },
  { id: "appsflyer", name: "AppsFlyer", iconKey: "analytics" },
  { id: "admob", name: "Google AdMob", iconKey: "admob", color: "#EA4335" },
  { id: "iap", name: "In-App Purchases", iconKey: "shopping-cart" },

  // Development Tools
  {
    id: "visual-studio",
    name: "Visual Studio",
    iconKey: "visualstudio",
    color: "#A78BFA",
  },
  { id: "git", name: "Git", iconKey: "git", color: "#F05032" },

  // Performance and Quality
  { id: "optimization", name: "Performance Optimization", iconKey: "gauge" },
  { id: "profiling", name: "Profiling", iconKey: "activity" },
  { id: "unit-testing", name: "Unit Testing", iconKey: "test-tube" },
  { id: "anr-handling", name: "ANR Handling", iconKey: "shield" },
  { id: "crash-handling", name: "Crash Handling", iconKey: "bug" },
  { id: "refactoring", name: "Code Refactoring", iconKey: "code" },

  // Platforms
  { id: "android", name: "Android", iconKey: "android", color: "#3DDC84" },
  { id: "ios", name: "iOS", iconKey: "apple", color: "#FFFFFF" },
  { id: "windows", name: "Windows", iconKey: "windows", color: "#0078D4" },

  // Integrations
  { id: "google-signin", name: "Google Sign-In", iconKey: "google" },
  {
    id: "facebook-signin",
    name: "Facebook Sign-In",
    iconKey: "facebook",
    color: "#1877F2",
  },
  { id: "ai-integration", name: "AI Integration with Unity", iconKey: "brain" },
];
