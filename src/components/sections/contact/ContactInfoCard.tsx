import { ArrowUpRight } from "lucide-react";

import type { ReactNode } from "react";

import { cn } from "@/utils/cn";

interface ContactInfoCardProps {
  label: string;
  value: string;
  icon: ReactNode;
  href?: string;
  openInNewTab?: boolean;
}

export function ContactInfoCard({
  label,
  value,
  icon,
  href,
  openInNewTab = false,
}: ContactInfoCardProps) {
  const className = cn(
    "flex min-w-0 items-center gap-4 rounded-card border border-border bg-surface p-4 sm:p-5",
    href && "group transition-colors duration-250 hover:border-primary/60",
  );

  const content = (
    <>
      <div
        className="flex size-12 shrink-0 items-center justify-center rounded-button border border-primary/20 bg-primary/10 text-accent"
        aria-hidden="true"
      >
        {icon}
      </div>

      <div className="min-w-0 flex-1 space-y-1">
        <p className="text-sm font-semibold text-foreground">{label}</p>

        <p className="text-sm wrap-anywhere text-secondary">{value}</p>
      </div>

      {href && (
        <ArrowUpRight
          size={18}
          className="shrink-0 text-accent transition-transform duration-250 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={openInNewTab ? "_blank" : undefined}
        rel={openInNewTab ? "noopener noreferrer" : undefined}
        className={className}
      >
        {content}
      </a>
    );
  }

  return <div className={className}>{content}</div>;
}
