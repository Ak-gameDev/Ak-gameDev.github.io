import { NavigationLink, SocialLinks } from "@/components/common";
import { Logo } from "@/components/layout/Logo";

import { profile } from "@/data/profile";

export function FooterBrand() {
  return (
    <div className="min-w-0 space-y-5">
      <NavigationLink
        target={{ type: "section", sectionId: "home" }}
        ariaLabel={`${profile.fullName} - Home`}
        className="inline-flex items-center gap-3 rounded-button"
      >
        <Logo initials={profile.initials} showName={false} size="md" />

        <div className="min-w-0">
          <p className="font-heading text-lg font-semibold text-foreground">
            {profile.displayName}
          </p>

          <p className="text-xs text-secondary">{profile.designation}</p>
        </div>
      </NavigationLink>

      <p className="max-w-sm text-sm leading-relaxed text-secondary">
        {profile.tagline}
      </p>

      <SocialLinks placement="footer" variant="icons" size="sm" />
    </div>
  );
}
