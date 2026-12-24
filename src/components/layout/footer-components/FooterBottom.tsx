import { profile } from "@/data/profile";

export function FooterBottom() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="flex flex-col gap-3 border-t border-border pt-6 text-xs leading-relaxed text-secondary sm:flex-row sm:items-center sm:justify-between">
      <p>
        &copy; {currentYear} {profile.fullName}. All rights reserved.
      </p>

      <p>
        Designed &amp; developed by{" "}
        <span className="font-medium text-foreground">
          {profile.displayName}.
        </span>
      </p>
    </div>
  );
}
