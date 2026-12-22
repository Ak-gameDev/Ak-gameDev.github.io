import { AnimatedReveal } from "@/components/animation";
import { Container } from "@/components/layout";

import { profile } from "@/data/profile";

import { HeroBackground } from "./HeroBackground";
import { HeroContent } from "./HeroContent";
import { ProfileImage } from "./ProfileImage";
import { ScrollIndicator } from "./ScrollIndicator";

export function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative isolate flex min-h-[calc(100svh-var(--navbar-height))] flex-col overflow-hidden bg-background"
    >
      <HeroBackground />

      <Container className="relative z-10 flex flex-1 flex-col justify-center">
        <div className="grid items-center gap-10 py-12 sm:gap-12 sm:py-16 lg:grid-cols-[3fr_2fr] lg:gap-12 lg:py-20 xl:gap-20">
          <div className="order-2 min-w-0 lg:order-1">
            <HeroContent />
          </div>

          <div className="order-1 min-w-0 px-3 lg:order-2">
            <AnimatedReveal
              trigger="mount"
              direction="right"
              duration={0.6}
              delay={0.3}
            >
              <ProfileImage
                photograph={profile.photograph}
                name={profile.displayName}
                initials={profile.initials}
              />
            </AnimatedReveal>
          </div>
        </div>
      </Container>

      <div className="relative z-10 pb-6">
        <AnimatedReveal
          trigger="mount"
          direction="fade"
          duration={0.4}
          delay={1}
        >
          <ScrollIndicator />
        </AnimatedReveal>
      </div>
    </section>
  );
}
