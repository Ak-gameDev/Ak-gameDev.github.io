import type { AnchorHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";

import type { NavigationTarget } from "@/types";
import { assetPath } from "@/utils/assetPath";
import { getSectionPath } from "@/utils/navigationUtils";

interface NavigationLinkProps extends Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "target" | "children" | "download"
> {
  target: NavigationTarget;
  children: ReactNode;
  ariaLabel?: string;
}

export function NavigationLink({
  target,
  children,
  ariaLabel,
  ...props
}: NavigationLinkProps) {
  switch (target.type) {
    case "section":
      return (
        <Link
          {...props}
          to={getSectionPath(target.sectionId)}
          aria-label={ariaLabel ?? props["aria-label"]}
        >
          {children}
        </Link>
      );

    case "route":
      return (
        <Link
          {...props}
          to={target.path}
          aria-label={ariaLabel ?? props["aria-label"]}
        >
          {children}
        </Link>
      );

    case "external":
      return (
        <a
          {...props}
          href={target.url}
          target={target.openInNewTab ? "_blank" : undefined}
          rel={target.openInNewTab ? "noopener noreferrer" : props.rel}
          aria-label={ariaLabel ?? props["aria-label"]}
        >
          {children}
        </a>
      );

    case "download":
      return (
        <a
          {...props}
          href={assetPath(target.path)}
          download={target.fileName ?? true}
          aria-label={ariaLabel ?? props["aria-label"]}
        >
          {children}
        </a>
      );
  }
}
