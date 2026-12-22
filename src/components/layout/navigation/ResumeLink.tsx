import { Download } from "lucide-react";

import { NavigationLink } from "@/components/common";
import { profile } from "@/data/profile";
import { cn } from "@/utils/cn";

interface ResumeLinkProps {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  label?: string;
  className?: string;
  onClick?: () => void;
}

const variants = {
  primary: "bg-primary-hover text-white hover:bg-indigo-700",
  outline: "border border-primary text-accent hover:bg-primary/10",
  ghost: "text-secondary hover:bg-surface-elevated hover:text-foreground",
};

const sizes = {
  sm: "min-h-9 px-3 text-sm",
  md: "min-h-12 px-5 text-sm",
  lg: "min-h-14 px-6 text-base",
};

export function ResumeLink({
  variant = "primary",
  size = "md",
  fullWidth = false,
  label = "Resume",
  className,
  onClick,
}: ResumeLinkProps) {
  if (!profile.resumePath) {
    return null;
  }

  return (
    <NavigationLink
      target={{
        type: "download",
        path: profile.resumePath,
        fileName: `${profile.fullName.replace(/\s+/g, "_")}_Resume.pdf`,
      }}
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-button font-medium transition-colors duration-150 motion-safe:active:scale-[0.98]",
        variants[variant],
        sizes[size],
        fullWidth && "w-full",
        className,
      )}
      ariaLabel="Download resume as PDF"
    >
      <Download size={18} aria-hidden="true" />

      <span>{label}</span>
    </NavigationLink>
  );
}
