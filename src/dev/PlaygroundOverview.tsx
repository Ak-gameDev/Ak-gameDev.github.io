import {
  Palette,
  Layers,
  LayoutTemplate,
  Zap,
  Database,
  Accessibility,
} from "lucide-react";
import { Card, Badge } from "@/components/common";

const modules = [
  {
    title: "Design Tokens",
    description: "Colors, typography, spacing, shadows and animation settings.",
    icon: Palette,
  },
  {
    title: "UI Components",
    description: "Button, IconButton, Card, Badge and TechnologyTag.",
    icon: Layers,
  },
  {
    title: "Layout Components",
    description:
      "Container, Section, SectionTitle, Divider, Logo and AvailabilityIndicator.",
    icon: LayoutTemplate,
  },
  {
    title: "Animation Utilities",
    description:
      "Reveal animations, stagger effects, page transitions and counters.",
    icon: Zap,
  },
  {
    title: "Data Models",
    description: "Strongly typed portfolio content and shared data contracts.",
    icon: Database,
  },
  {
    title: "Accessibility",
    description:
      "Keyboard navigation, focus indicators and reduced-motion support.",
    icon: Accessibility,
  },
];

export default function PlaygroundOverview() {
  return (
    <div className="space-y-10 p-6 lg:p-10">
      <header className="space-y-4">
        <Badge variant="primary">PORTFOLIO FOUNDATION</Badge>

        <h1 className="text-4xl font-bold sm:text-5xl">
          Midnight <span className="text-accent">Indigo.</span>
        </h1>

        <p className="max-w-2xl text-secondary">
          A centralized playground for developing, testing and maintaining our
          portfolio design system.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {modules.map(({ title, description, icon: Icon }) => (
          <Card key={title} hoverable className="space-y-4">
            <div className="flex size-12 items-center justify-center rounded-button bg-primary/10">
              <Icon size={24} className="text-accent" />
            </div>

            <h2 className="text-xl">{title}</h2>

            <p className="text-sm text-secondary">{description}</p>

            <Badge variant="primary">Implemented</Badge>
          </Card>
        ))}
      </div>

      <Card className="space-y-4">
        <h2 className="text-xl">Technology Stack</h2>

        <div className="flex flex-wrap gap-2">
          {[
            "React",
            "TypeScript",
            "Vite",
            "Tailwind CSS",
            "Motion",
            "Lucide React",
            "React Icons",
            "React Router",
          ].map((technology) => (
            <Badge key={technology}>{technology}</Badge>
          ))}
        </div>
      </Card>
    </div>
  );
}
