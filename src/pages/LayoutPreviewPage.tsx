import { ArrowRight, Layers, Code, Monitor } from "lucide-react";
import {
  Button,
  Card,
  Divider,
  AvailabilityIndicator,
} from "@/components/common";
import { Container, Section, SectionTitle, Logo } from "@/components/layout";

export default function LayoutPreviewPage() {
  return (
    <main>
      {/* Preview Header */}
      <header className="border-b border-border bg-surface">
        <Container className="flex min-h-18 items-center justify-between gap-4">
          <Logo initials="YN" name="Your Name" />

          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              document.getElementById("availability")?.scrollIntoView()
            }
          >
            Contact
          </Button>
        </Container>
      </header>

      {/* Standard Section */}
      <Section id="overview" aria-labelledby="overview-heading">
        <SectionTitle
          headingId="overview-heading"
          number={1}
          eyebrow="Layout System"
          title="Consistent"
          accent="Design."
          description="Reusable layout components that establish the foundation of our portfolio."
        />

        <div className="grid gap-6 md:grid-cols-3">
          <Card hoverable className="space-y-4">
            <Layers size={32} className="text-accent" />
            <h3 className="text-xl">Reusable Layouts</h3>
            <p className="text-secondary">
              Consistent section spacing and content alignment.
            </p>
          </Card>

          <Card hoverable className="space-y-4">
            <Code size={32} className="text-accent" />
            <h3 className="text-xl">Clean Architecture</h3>
            <p className="text-secondary">
              Modular components with TypeScript support.
            </p>
          </Card>

          <Card hoverable className="space-y-4">
            <Monitor size={32} className="text-accent" />
            <h3 className="text-xl">Responsive Design</h3>
            <p className="text-secondary">
              Adaptable layouts for different screen sizes.
            </p>
          </Card>
        </div>
      </Section>

      <Divider variant="gradient" />

      {/* Container Sizes */}
      <Section
        id="containers"
        variant="surface"
        aria-labelledby="containers-heading"
      >
        <SectionTitle
          headingId="containers-heading"
          number={2}
          eyebrow="Content Width"
          title="Container"
          accent="Sizes."
          align="center"
          description="Different content widths for different layout requirements."
        />

        <div className="space-y-4">
          <Container size="sm" padded={false}>
            <Card variant="highlighted" className="text-center">
              Small — 768px
            </Card>
          </Container>

          <Container size="md" padded={false}>
            <Card variant="highlighted" className="text-center">
              Medium — 1024px
            </Card>
          </Container>

          <Container size="lg" padded={false}>
            <Card variant="highlighted" className="text-center">
              Large — 1280px
            </Card>
          </Container>
        </div>
      </Section>

      {/* Logo Variants */}
      <Section id="branding" aria-labelledby="branding-heading">
        <SectionTitle
          headingId="branding-heading"
          number={3}
          eyebrow="Brand Identity"
          title="Logo"
          accent="Variants."
        />

        <Card className="space-y-8">
          <div className="flex flex-wrap items-center gap-8">
            <Logo initials="YN" name="Your Name" />
            <Logo initials="YN" name="Your Name" variant="outline" />
            <Logo initials="YN" name="Your Name" variant="subtle" />
          </div>

          <Divider />

          <div className="flex flex-wrap items-center gap-6">
            <Logo initials="YN" size="sm" showName={false} />
            <Logo initials="YN" size="md" showName={false} />
            <Logo initials="YN" size="lg" showName={false} />
          </div>
        </Card>
      </Section>

      {/* Availability */}
      <Section
        id="availability"
        variant="gradient"
        aria-labelledby="availability-heading"
      >
        <SectionTitle
          headingId="availability-heading"
          number={4}
          eyebrow="Professional Status"
          title="Availability"
          accent="Indicators."
          align="center"
        />

        <Card className="space-y-6">
          <div className="flex flex-wrap justify-center gap-4">
            <AvailabilityIndicator status="available" />
            <AvailabilityIndicator status="limited" />
            <AvailabilityIndicator status="unavailable" />
          </div>

          <Divider />

          <div className="flex justify-center">
            <AvailabilityIndicator
              status="available"
              label="Available for professional opportunities"
              animated={false}
            />
          </div>
        </Card>
      </Section>

      {/* Contact Layout Preview */}
      <Section
        variant="surface"
        spacing="compact"
        aria-labelledby="contact-heading"
      >
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-3">
            <h2 id="contact-heading" className="text-3xl font-bold">
              Ready to <span className="text-accent">connect?</span>
            </h2>

            <p className="text-secondary">
              This is a preview of our reusable layout system.
            </p>
          </div>

          <Button
            size="lg"
            rightIcon={<ArrowRight size={18} />}
            onClick={() => window.scrollTo({ top: 0 })}
          >
            Back to Top
          </Button>
        </div>
      </Section>

      <Divider />

      <footer>
        <Container className="flex flex-wrap items-center justify-between gap-4 py-6">
          <Logo initials="YN" name="Your Name" size="sm" />

          <p className="text-sm text-secondary">Layout System Preview</p>
        </Container>
      </footer>
    </main>
  );
}
