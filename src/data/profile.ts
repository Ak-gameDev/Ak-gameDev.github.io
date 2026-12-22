import type { Profile } from "@/types";
import { siteConfig } from "./siteConfig";

export const profile: Profile = {
  fullName: "Amit Kumar",
  displayName: "Amit Kumar",
  initials: "AK",

  designation: "Unity Game Developer",

  tagline: "Building Immersive Experiences. Engineering Reliable Solutions.",

  introduction:
    "Unity Game Developer with 4+ years of experience building engaging 2D and 3D games, real-time multiplayer systems and cross-platform mobile applications.",

  biography: [
    "I'm a Unity Game Developer passionate about building immersive games, scalable systems and engaging digital experiences.",

    "My professional journey spans 2D and 3D game development, real-time multiplayer systems and cross-platform mobile applications. I have worked across the development lifecycle, from concept and gameplay implementation to optimization and deployment.",

    "My experience includes multiplayer networking, Firebase integration, analytics, monetization and hardware communication using Bluetooth Low Energy.",

    "I enjoy solving complex technical challenges, improving application performance and continuously exploring new technologies.",
  ],

  email: "kumaramit71644@gmail.com",
  location: "Delhi, India",

  resumePath: siteConfig.assets.resume,

  availability: "unavailable",

  statistics: [
    {
      id: "experience",
      label: "Years of Experience",
      value: 4,
      suffix: "+",
      iconKey: "briefcase",
    },
    {
      id: "platforms",
      label: "Platforms Supported",
      value: 2,
      iconKey: "smartphone",
    },
  ],

  strengths: [
    {
      id: "problem-solving",
      title: "Problem Solving",
      description:
        "Solving complex gameplay, networking and application challenges through practical technical solutions.",
      iconKey: "lightbulb",
    },
    {
      id: "scalable-development",
      title: "Scalable Development",
      description:
        "Building reliable, maintainable and reusable systems for games and applications.",
      iconKey: "layers",
    },
    {
      id: "continuous-learning",
      title: "Continuous Learning",
      description:
        "Continuously exploring technologies and development approaches to improve my technical expertise.",
      iconKey: "book-open",
    },
  ],

  photograph: {
    src: "images/profile/profile.webp",
    alt: "Professional portrait of Amit Kumar",
    width: 900,
    height: 1200,
  },
};
