import { useState } from "react";
import { ArrowDown, RefreshCw, Layers, Code, Monitor, Zap } from "lucide-react";

import { Button, Card, Badge } from "@/components/common";
import { Section, SectionTitle } from "@/components/layout";
import {
  AnimatedReveal,
  StaggerContainer,
  StaggerItem,
  PageTransition,
  AnimatedCounter,
} from "@/components/animation";
import type { RevealDirection } from "@/utils/animationVariants";

const directions: RevealDirection[] = [
  "up",
  "down",
  "left",
  "right",
  "scale",
  "fade",
];

const features = [
  { title: "Performance", icon: Zap },
  { title: "Architecture", icon: Layers },
  { title: "Development", icon: Code },
  { title: "Responsive UI", icon: Monitor },
];

const statistics = [
  { label: "Years of experience", value: 4.5, decimals: 1 },
  { label: "Projects completed", value: 25, decimals: 0 },
  { label: "Technologies explored", value: 15, decimals: 0 },
  { label: "Platforms supported", value: 4, decimals: 0 },
];

export default function AnimationPreviewPage() {
  const [revealKey, setRevealKey] = useState(0);
  const [staggerKey, setStaggerKey] = useState(0);
  const [counterKey, setCounterKey] = useState(0);
  const [pageKey, setPageKey] = useState(0);

  return (
    <main>
      {/* Hero Animation */}
      <Section spacing="large">
        <StaggerContainer trigger="mount" stagger={0.12} className="space-y-6">
          <StaggerItem>
            <Badge variant="primary">ANIMATION SYSTEM</Badge>
          </StaggerItem>

          <StaggerItem duration={0.6}>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Motion with <span className="text-accent">Purpose.</span>
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="max-w-xl text-secondary">
              A reusable animation system designed for smooth, accessible, and
              consistent portfolio interactions.
            </p>
          </StaggerItem>

          <StaggerItem>
            <Button
              rightIcon={<ArrowDown size={18} />}
              onClick={() =>
                document.getElementById("reveals")?.scrollIntoView()
              }
            >
              Explore Animations
            </Button>
          </StaggerItem>
        </StaggerContainer>
      </Section>

      {/* Reveal Animations */}
      <Section id="reveals" variant="surface">
        <SectionTitle
          number={1}
          eyebrow="Entrance Effects"
          title="Reveal"
          accent="Animations."
          description="Six reusable animation directions."
        />

        <div className="mb-6">
          <Button
            variant="outline"
            leftIcon={<RefreshCw size={16} />}
            onClick={() => setRevealKey((key) => key + 1)}
          >
            Replay Reveals
          </Button>
        </div>

        <div
          key={revealKey}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {directions.map((direction) => (
            <AnimatedReveal key={direction} direction={direction}>
              <Card className="space-y-3">
                <Layers size={28} className="text-accent" />

                <h3 className="text-xl capitalize">{direction}</h3>

                <p className="text-sm text-secondary">
                  Reusable entrance animation.
                </p>
              </Card>
            </AnimatedReveal>
          ))}
        </div>
      </Section>

      {/* Stagger Animations */}
      <Section>
        <SectionTitle
          number={2}
          eyebrow="Sequential Effects"
          title="Staggered"
          accent="Animations."
          description="Animate groups of elements in a coordinated sequence."
        />

        <Button
          variant="outline"
          className="mb-6"
          leftIcon={<RefreshCw size={16} />}
          onClick={() => setStaggerKey((key) => key + 1)}
        >
          Replay Stagger
        </Button>

        <StaggerContainer
          key={staggerKey}
          stagger={0.12}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {features.map(({ title, icon: Icon }) => (
            <StaggerItem key={title}>
              <Card hoverable className="space-y-4">
                <Icon size={32} className="text-accent" />

                <h3 className="text-lg">{title}</h3>

                <p className="text-sm text-secondary">
                  Sequential animation example.
                </p>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      {/* Animated Counters */}
      <Section variant="gradient">
        <SectionTitle
          number={3}
          eyebrow="Statistics"
          title="Animated"
          accent="Counters."
          description="Illustrative portfolio statistics."
          align="center"
        />

        <div className="mb-6 flex justify-center">
          <Button
            variant="outline"
            leftIcon={<RefreshCw size={16} />}
            onClick={() => setCounterKey((key) => key + 1)}
          >
            Replay Counters
          </Button>
        </div>

        <div
          key={counterKey}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {statistics.map((statistic) => (
            <Card key={statistic.label} className="space-y-3 text-center">
              <AnimatedCounter
                value={statistic.value}
                decimals={statistic.decimals}
                suffix="+"
                className="font-heading text-4xl font-bold text-accent"
              />

              <p className="text-sm text-secondary">{statistic.label}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Page Transition */}
      <Section variant="surface">
        <SectionTitle
          number={4}
          eyebrow="Navigation"
          title="Page"
          accent="Transitions."
        />

        <Button
          variant="outline"
          className="mb-6"
          leftIcon={<RefreshCw size={16} />}
          onClick={() => setPageKey((key) => key + 1)}
        >
          Replay Page Entrance
        </Button>

        <PageTransition key={pageKey}>
          <Card className="space-y-4">
            <Monitor size={32} className="text-accent" />

            <h3 className="text-2xl">Page Content</h3>

            <p className="text-secondary">
              A lightweight entrance transition for dedicated pages.
            </p>
          </Card>
        </PageTransition>
      </Section>
    </main>
  );
}
