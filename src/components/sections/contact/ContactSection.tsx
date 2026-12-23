import { AnimatedReveal } from "@/components/animation";
import { Section, SectionTitle } from "@/components/layout";

import { contact } from "@/data/contact";
import { siteConfig } from "@/data/siteConfig";

import { ContactInformation } from "./ContactInformation";
import { ContactForm } from "./ContactForm";
import { ContactFormUnavailable } from "./ContactFormUnavailable";

export function ContactSection() {
  const heading = contact.heading.endsWith(".")
    ? contact.heading.slice(0, -1)
    : contact.heading;

  return (
    <Section id="contact" variant="default" aria-labelledby="contact-heading">
      <AnimatedReveal direction="up">
        <SectionTitle
          number={5}
          eyebrow="Contact"
          title={heading}
          accent="."
          description={contact.description}
          headingId="contact-heading"
        />
      </AnimatedReveal>

      <div className="grid min-w-0 grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,9fr)_minmax(0,11fr)] lg:gap-12">
        <AnimatedReveal direction="up" className="min-w-0">
          <ContactInformation />
        </AnimatedReveal>

        <AnimatedReveal
          direction="up"
          delay={0.1}
          amount={0.05}
          className="min-w-0"
        >
          {siteConfig.features.contactForm ? (
            <ContactForm config={contact.form} email={contact.email} />
          ) : (
            <ContactFormUnavailable email={contact.email} />
          )}
        </AnimatedReveal>
      </div>
    </Section>
  );
}
