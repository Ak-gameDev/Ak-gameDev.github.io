import { ArrowUpRight, Mail } from "lucide-react";

import { AnimatedReveal } from "@/components/animation";
import {
  AvailabilityIndicator,
  NavigationLink,
  SocialLinks,
} from "@/components/common";

import { profile } from "@/data/profile";
import { siteConfig } from "@/data/siteConfig";

export function HeroContent() {
  return (
    <div className="relative z-10 space-y-5 text-center lg:space-y-6 lg:text-left">
      {siteConfig.features.availabilityIndicator && (
        <AnimatedReveal trigger="mount" direction="fade" duration={0.4}>
          <div className="flex justify-center lg:justify-start">
            <AvailabilityIndicator
              status={profile.availability}
              label={profile.availabilityLabel}
            />
          </div>
        </AnimatedReveal>
      )}

      <AnimatedReveal
        trigger="mount"
        direction="fade"
        duration={0.4}
        delay={0.1}
      >
        <p className="text-base font-medium text-secondary lg:text-lg">
          Hello, I'm
        </p>
      </AnimatedReveal>

      <AnimatedReveal
        trigger="mount"
        direction="up"
        duration={0.6}
        delay={0.25}
      >
        <h1 className="font-heading text-[clamp(2.5rem,6vw,5rem)] leading-[1.05] font-bold tracking-tight text-foreground">
          {profile.displayName}
          <span className="text-accent">.</span>
        </h1>
      </AnimatedReveal>

      <AnimatedReveal trigger="mount" direction="up" duration={0.6} delay={0.4}>
        <p className="font-heading text-xl font-semibold text-accent sm:text-2xl lg:text-[1.75rem]">
          {profile.designation}
        </p>
      </AnimatedReveal>

      <AnimatedReveal
        trigger="mount"
        direction="up"
        duration={0.6}
        delay={0.55}
      >
        <div className="mx-auto max-w-xl space-y-4 lg:mx-0">
          <p className="text-base leading-relaxed font-medium text-foreground lg:text-lg">
            {profile.tagline}
          </p>

          <p className="text-sm leading-relaxed text-secondary sm:text-base">
            {profile.introduction}
          </p>
        </div>
      </AnimatedReveal>

      <AnimatedReveal trigger="mount" direction="up" duration={0.6} delay={0.7}>
        <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row lg:justify-start">
          <NavigationLink
            target={{ type: "section", sectionId: "projects" }}
            className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-button bg-primary-hover px-6 font-medium text-white transition-colors duration-150 hover:bg-indigo-700 sm:w-auto lg:min-h-14"
          >
            View My Work
            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className="transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </NavigationLink>

          <NavigationLink
            target={{ type: "section", sectionId: "contact" }}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-button border border-primary px-6 font-medium text-accent transition-colors duration-150 hover:bg-primary/10 sm:w-auto lg:min-h-14"
          >
            <Mail size={18} aria-hidden="true" />
            Contact Me
          </NavigationLink>
        </div>
      </AnimatedReveal>

      <AnimatedReveal
        trigger="mount"
        direction="fade"
        duration={0.4}
        delay={0.85}
      >
        <SocialLinks
          placement="hero"
          className="justify-center pt-1 lg:justify-start"
        />
      </AnimatedReveal>
    </div>
  );
}
