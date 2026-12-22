import { useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  Download,
  Layers,
  Mail,
  Menu,
  Send,
  X,
} from "lucide-react";
import { SiReact, SiTypescript, SiGit } from "react-icons/si";

import {
  Button,
  IconButton,
  Card,
  Badge,
  TechnologyTag,
} from "@/components/common";

export default function DesignSystemPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  async function handleLoadingTest() {
    setIsLoading(true);

    try {
      await new Promise<void>((resolve) => setTimeout(resolve, 2000));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="section-spacing">
      <div className="content-container space-y-16">
        <header className="space-y-4">
          <Badge variant="primary">DESIGN SYSTEM</Badge>

          <h1 className="text-4xl font-bold sm:text-6xl">
            Component <span className="text-accent">Library.</span>
          </h1>

          <p className="max-w-xl text-secondary">
            Reusable components for the Midnight Indigo portfolio.
          </p>
        </header>

        {/* Buttons */}
        <section className="space-y-6">
          <h2 className="text-2xl">01. Buttons</h2>

          <Card className="space-y-6">
            <h3 className="text-lg">Variants</h3>

            <div className="flex flex-wrap gap-4">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
            </div>

            <h3 className="text-lg">Sizes</h3>

            <div className="flex flex-wrap items-center gap-4">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>

            <h3 className="text-lg">Icons</h3>

            <div className="flex flex-wrap gap-4">
              <Button leftIcon={<Download size={18} />}>Resume</Button>

              <Button variant="outline" rightIcon={<ArrowRight size={18} />}>
                View Projects
              </Button>
            </div>

            <h3 className="text-lg">Interactive States</h3>

            <div className="flex flex-wrap gap-4">
              <Button
                isLoading={isLoading}
                loadingText="Sending..."
                rightIcon={<Send size={18} />}
                onClick={handleLoadingTest}
              >
                Test Loading
              </Button>

              <Button disabled>Disabled</Button>

              <Button
                variant="secondary"
                onClick={() => setClickCount((count) => count + 1)}
              >
                Click Count: {clickCount}
              </Button>
            </div>

            <Button fullWidth variant="outline">
              Full Width Button
            </Button>
          </Card>
        </section>

        {/* Icon Buttons */}
        <section className="space-y-6">
          <h2 className="text-2xl">02. Icon Buttons</h2>

          <Card className="space-y-6">
            <div className="flex flex-wrap items-center gap-4">
              <IconButton
                icon={<Menu size={20} />}
                label="Menu"
                variant="primary"
              />

              <IconButton icon={<Mail size={20} />} label="Email" />

              <IconButton
                icon={<X size={20} />}
                label="Close"
                variant="ghost"
              />

              <IconButton
                icon={<ArrowUp size={20} />}
                label="Back to top"
                variant="outline"
                rounded
                size="lg"
                onClick={() => window.scrollTo({ top: 0 })}
              />
            </div>
          </Card>
        </section>

        {/* Cards */}
        <section className="space-y-6">
          <h2 className="text-2xl">03. Cards</h2>

          <div className="grid gap-6 sm:grid-cols-2">
            <Card className="space-y-3">
              <Layers size={28} className="text-accent" />
              <h3 className="text-xl">Default Card</h3>
              <p className="text-secondary">
                Standard portfolio content surface.
              </p>
            </Card>

            <Card variant="elevated" className="space-y-3">
              <Layers size={28} className="text-accent" />
              <h3 className="text-xl">Elevated Card</h3>
              <p className="text-secondary">Elevated background and shadow.</p>
            </Card>

            <Card variant="highlighted" className="space-y-3">
              <Layers size={28} className="text-accent" />
              <h3 className="text-xl">Highlighted Card</h3>
              <p className="text-secondary">Important or featured content.</p>
            </Card>

            <Card hoverable className="space-y-3">
              <Layers size={28} className="text-accent" />
              <h3 className="text-xl">Hoverable Card</h3>
              <p className="text-secondary">
                Hover to preview the interaction.
              </p>
            </Card>
          </div>
        </section>

        {/* Badges */}
        <section className="space-y-6">
          <h2 className="text-2xl">04. Badges</h2>

          <Card>
            <div className="flex flex-wrap gap-3">
              <Badge>Professional</Badge>
              <Badge variant="primary">Featured</Badge>

              <Badge variant="success" dot>
                Available
              </Badge>

              <Badge variant="warning">In Development</Badge>
              <Badge variant="error">Unavailable</Badge>
              <Badge variant="outline">Personal</Badge>
            </div>
          </Card>
        </section>

        {/* Technology Tags */}
        <section className="space-y-6">
          <h2 className="text-2xl">05. Technology Tags</h2>

          <Card>
            <div className="flex flex-wrap gap-3">
              <TechnologyTag
                name="React"
                icon={<SiReact size={16} />}
                iconColor="#61DAFB"
              />

              <TechnologyTag
                name="TypeScript"
                icon={<SiTypescript size={16} />}
                iconColor="#3178C6"
              />

              <TechnologyTag
                name="Git"
                icon={<SiGit size={16} />}
                iconColor="#F05032"
              />

              <TechnologyTag name="Design Patterns" />
              <TechnologyTag name="Optimization" />
              <TechnologyTag name="Architecture" />
            </div>
          </Card>
        </section>
      </div>
    </main>
  );
}
