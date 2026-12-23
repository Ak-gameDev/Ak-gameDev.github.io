import { ArrowLeft, FolderOpen } from "lucide-react";

import { AnimatedReveal } from "@/components/animation";
import { NavigationLink } from "@/components/common";

export function ProjectsPageHeader() {
  return (
    <AnimatedReveal direction="up" trigger="mount">
      <header className="space-y-6">
        <NavigationLink
          target={{ type: "route", path: "/" }}
          className="group inline-flex min-h-11 items-center gap-2 rounded-button text-sm font-medium text-secondary transition-colors duration-200 hover:text-accent"
        >
          <ArrowLeft
            size={18}
            aria-hidden="true"
            className="transition-transform duration-200 motion-safe:group-hover:-translate-x-1"
          />
          Back to Home
        </NavigationLink>

        <div className="max-w-3xl space-y-5">
          <p className="text-xs font-semibold tracking-widest text-accent uppercase">
            Portfolio / Projects
          </p>

          <h1
            id="projects-page-heading"
            className="font-heading text-4xl leading-tight font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            All Projects<span className="text-accent">.</span>
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-secondary lg:text-lg">
            Explore my game development projects, technical experiments and
            engineering solutions, highlighting my approach to development,
            problem solving and performance.
          </p>

          <div className="inline-flex items-center gap-2 text-sm text-secondary">
            <FolderOpen size={18} className="text-accent" aria-hidden="true" />
            Complete project collection
          </div>
        </div>
      </header>
    </AnimatedReveal>
  );
}
