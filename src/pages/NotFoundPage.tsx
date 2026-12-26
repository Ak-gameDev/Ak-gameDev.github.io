import { ArrowLeft, SearchX } from "lucide-react";

import { Section } from "@/components/layout";
import { NavigationLink } from "@/components/common";

export default function NotFoundPage() {
  return (
    <Section spacing="none" className="flex min-h-[65vh] items-center">
      <div className="mx-auto max-w-xl space-y-6 py-16 text-center">
        <div className="mx-auto flex size-20 items-center justify-center rounded-image bg-primary/10">
          <SearchX size={40} className="text-accent" />
        </div>

        <p className="font-heading text-7xl font-bold text-accent">404</p>

        <h1 className="text-3xl font-bold">Page Not Found</h1>

        <p className="text-secondary">
          The page or project you are looking for does not exist or may have
          been moved.
        </p>

        <NavigationLink
          target={{ type: "route", path: "/" }}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-button bg-primary-hover px-6 font-medium text-white"
        >
          <ArrowLeft size={18} />
          Back to Homepage
        </NavigationLink>
      </div>
    </Section>
  );
}
