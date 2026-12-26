import { Mail } from "lucide-react";

import { Card, NavigationLink } from "@/components/common";

interface ContactFormUnavailableProps {
  email: string;
}

export function ContactFormUnavailable({ email }: ContactFormUnavailableProps) {
  return (
    <Card
      padding="lg"
      className="flex min-h-80 flex-col items-center justify-center gap-5 text-center"
    >
      <div className="flex size-16 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-accent">
        <Mail size={30} aria-hidden="true" />
      </div>

      <h3 className="font-heading text-2xl font-semibold text-foreground">
        Contact Me Directly
      </h3>

      <p className="max-w-sm text-sm leading-relaxed text-secondary sm:text-base">
        The contact form is currently unavailable. You can still reach me
        directly by email.
      </p>

      <NavigationLink
        target={{ type: "external", url: `mailto:${email}` }}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-button bg-primary-hover px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-indigo-700"
      >
        <Mail size={18} aria-hidden="true" />
        Send an Email
      </NavigationLink>
    </Card>
  );
}
