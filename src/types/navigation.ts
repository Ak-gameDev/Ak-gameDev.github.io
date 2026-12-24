export type SectionId =
  "home" | "about" | "projects" | "skills" | "experience" | "contact";

export type PageRoute = "/" | "/projects" | `/projects/${string}` | "/privacy";

export type NavigationPlacement = "navbar" | "mobile" | "footer";

export type NavigationTarget =
  | {
      type: "section";
      sectionId: SectionId;
    }
  | {
      type: "route";
      path: PageRoute;
    }
  | {
      type: "external";
      url: string;
      openInNewTab?: boolean;
    }
  | {
      type: "download";
      path: string;
      fileName?: string;
    };

export interface NavigationItem {
  id: string;
  label: string;
  target: NavigationTarget;

  placements: NavigationPlacement[];

  iconKey?: string;
  displayOrder?: number;
}
