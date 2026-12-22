import type { ReactNode, MouseEventHandler } from "react";
import { Link } from "react-router-dom";

import type { NavigationTarget } from "@/types";
import { assetPath } from "@/utils/assetPath";
import { getSectionPath } from "@/utils/navigationUtils";

interface NavigationLinkProps {
  target: NavigationTarget;
  children: ReactNode;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  ariaLabel?: string;
}

export function NavigationLink({
  target,
  children,
  className,
  onClick,
  ariaLabel,
}: NavigationLinkProps) {
  switch (target.type) {
    case "section":
      return (
        <Link
          to={getSectionPath(target.sectionId)}
          className={className}
          onClick={onClick}
          aria-label={ariaLabel}
        >
          {children}
        </Link>
      );

    case "route":
      return (
        <Link
          to={target.path}
          className={className}
          onClick={onClick}
          aria-label={ariaLabel}
        >
          {children}
        </Link>
      );

    case "external":
      return (
        <a
          href={target.url}
          target={target.openInNewTab ? "_blank" : undefined}
          rel={target.openInNewTab ? "noopener noreferrer" : undefined}
          className={className}
          onClick={onClick}
          aria-label={ariaLabel}
        >
          {children}
        </a>
      );

    case "download":
      return (
        <a
          href={assetPath(target.path)}
          download={target.fileName ?? true}
          className={className}
          onClick={onClick}
          aria-label={ariaLabel}
        >
          {children}
        </a>
      );
  }
}
