import { Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

import { AvailabilityIndicator, SocialLinks } from "@/components/common";

import { contact } from "@/data/contact";
import { profile } from "@/data/profile";
import { siteConfig } from "@/data/siteConfig";

import { getSocialLinks } from "@/utils/navigationUtils";
import { getSafeExternalUrl } from "@/utils/mediaUtils";

import { ContactInfoCard } from "./ContactInfoCard";

export function ContactInformation() {
  const socialLinks = getSocialLinks("contact");

  const linkedin = socialLinks.find((link) => link.platform === "linkedin");
  const github = socialLinks.find((link) => link.platform === "github");

  const linkedinUrl = linkedin ? getSafeExternalUrl(linkedin.url) : undefined;
  const githubUrl = github ? getSafeExternalUrl(github.url) : undefined;

  return (
    <div className="min-w-0 space-y-8">
      <div className="space-y-4">
        <h3 className="font-heading text-2xl font-semibold text-foreground sm:text-3xl">
          Get in Touch
        </h3>

        <p className="max-w-lg text-base leading-relaxed text-secondary">
          I'm always interested in discussing game development, technology and
          new professional opportunities.
        </p>

        {siteConfig.features.availabilityIndicator && (
          <AvailabilityIndicator
            status={profile.availability}
            label={profile.availabilityLabel}
          />
        )}
      </div>

      <div className="space-y-4">
        <ContactInfoCard
          label="Email"
          value={contact.email}
          icon={<Mail size={24} />}
          href={`mailto:${contact.email}`}
        />

        {linkedinUrl && (
          <ContactInfoCard
            label="LinkedIn"
            value="Connect professionally"
            icon={<FaLinkedinIn size={22} />}
            href={linkedinUrl}
            openInNewTab
          />
        )}

        {githubUrl && (
          <ContactInfoCard
            label="GitHub"
            value="Explore my repositories"
            icon={<FaGithub size={24} />}
            href={githubUrl}
            openInNewTab
          />
        )}

        {contact.location && (
          <ContactInfoCard
            label="Location"
            value={contact.location}
            icon={<MapPin size={24} />}
          />
        )}
      </div>

      {socialLinks.length > 0 && (
        <div className="space-y-4 border-t border-border pt-6">
          <p className="text-sm font-medium text-secondary">Find me online</p>

          <SocialLinks placement="contact" variant="icons" size="md" />
        </div>
      )}
    </div>
  );
}
