import type { SocialLink } from "@/types";
import { profile } from "./profile";

export const socialLinks: SocialLink[] = [
  {
    id: "linkedin",
    platform: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/amit-kumar-897067235",
    iconKey: "linkedin",
    placements: ["hero", "contact", "footer"],
    openInNewTab: true,
    displayOrder: 1,
  },
  {
    id: "email",
    platform: "email",
    label: "Email",
    url: `mailto:${profile.email}`,
    iconKey: "mail",
    placements: ["hero", "contact", "footer"],
    openInNewTab: false,
    displayOrder: 2,
  },
];
