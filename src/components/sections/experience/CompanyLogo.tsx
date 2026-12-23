import { useState } from "react";
import { Building2 } from "lucide-react";

import type { ImageAsset } from "@/types";

import { assetPath } from "@/utils/assetPath";
import { cn } from "@/utils/cn";

interface CompanyLogoProps {
  company: string;
  logo?: ImageAsset;
  className?: string;
}

export function CompanyLogo({ company, logo, className }: CompanyLogoProps) {
  const [failedSource, setFailedSource] = useState<string | null>(null);

  const source = logo ? assetPath(logo.src) : "";

  const hasLogo = Boolean(source) && failedSource !== source;

  return (
    <div
      className={cn(
        "flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-card border border-border bg-surface-elevated sm:size-16",
        className,
      )}
    >
      {hasLogo ? (
        <img
          src={source}
          alt={logo?.alt ?? `${company} logo`}
          loading="lazy"
          decoding="async"
          width={64}
          height={64}
          onError={() => setFailedSource(source)}
          className="h-full w-full object-contain p-2"
        />
      ) : (
        <Building2 size={28} className="text-accent" aria-hidden="true" />
      )}
    </div>
  );
}
