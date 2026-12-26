import type { IconType } from "react-icons";

import { FaGithub, FaLinkedinIn, FaYoutube, FaItchIo } from "react-icons/fa";
import { Mail, Globe, ExternalLink } from "lucide-react";

import type { SocialPlacement, SocialPlatform } from "@/types";

import { getSocialLinks } from "@/utils/navigationUtils";
import { cn } from "@/utils/cn";

interface SocialLinksProps {
  placement: SocialPlacement;
  variant?: "icons" | "labeled";
  size?: "sm" | "md" | "lg";
  align?: "left" | "center" | "right";
  className?: string;
}

const brandIcons: Partial<Record<SocialPlatform, IconType>> = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  youtube: FaYoutube,
  "itch-io": FaItchIo,
};

const iconSizes = {
  sm: 16,
  md: 20,
  lg: 24,
};

const buttonSizes = {
  sm: "min-h-9 min-w-9",
  md: "min-h-11 min-w-11",
  lg: "min-h-13 min-w-13",
};

const alignments = {
  left: "justify-start",
  center: "justify-center",
  right: "justify-end",
};

function SocialIcon({
  platform,
  size,
}: {
  platform: SocialPlatform;
  size: number;
}) {
  const BrandIcon = brandIcons[platform];

  if (BrandIcon) {
    return <BrandIcon size={size} aria-hidden="true" />;
  }

  switch (platform) {
    case "email":
      return <Mail size={size} aria-hidden="true" />;

    case "website":
      return <Globe size={size} aria-hidden="true" />;

    default:
      return <ExternalLink size={size} aria-hidden="true" />;
  }
}

export function SocialLinks({
  placement,
  variant = "icons",
  size = "md",
  align = "left",
  className,
}: SocialLinksProps) {
  const links = getSocialLinks(placement);

  if (links.length === 0) {
    return null;
  }

  return (
    <ul
      aria-label="Social links"
      className={cn(
        "flex flex-wrap items-center gap-3",
        alignments[align],
        className,
      )}
    >
      {links.map((link) => (
        <li key={link.id}>
          <a
            href={link.url}
            target={link.openInNewTab ? "_blank" : undefined}
            rel={link.openInNewTab ? "noopener noreferrer" : undefined}
            aria-label={
              link.openInNewTab
                ? `${link.label} (opens in a new tab)`
                : link.label
            }
            title={link.label}
            className={cn(
              "inline-flex items-center justify-center gap-2 rounded-button border border-border bg-surface/70 text-secondary transition-colors duration-200 hover:border-primary hover:bg-primary/10 hover:text-accent",
              buttonSizes[size],
              variant === "labeled" && "px-4 text-sm font-medium",
            )}
          >
            <SocialIcon platform={link.platform} size={iconSizes[size]} />

            {variant === "labeled" && <span>{link.label}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
