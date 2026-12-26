import { useRef } from "react";
import { Send, ShieldCheck } from "lucide-react";

import type { FormEvent } from "react";

import { Button, Card } from "@/components/common";
import { FormInput, FormTextarea } from "@/components/forms";

import type { ContactServiceConfig } from "@/types";

import { useContactForm } from "@/hooks/useContactForm";

import { contactFieldLimits } from "@/utils/contactValidation";

import { ContactFormStatus } from "./ContactFormStatus";
import { ContactFormUnavailable } from "./ContactFormUnavailable";

interface ContactFormProps {
  config: ContactServiceConfig;
  email: string;
}

export function ContactForm({ config, email }: ContactFormProps) {
  const formRef = useRef<HTMLFormElement>(null);

  const {
    values,
    errors,
    submissionState,
    honeypot,
    setHoneypot,
    isConfigured,
    isSubmitting,
    updateField,
    validateField,
    submit,
  } = useContactForm(config);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const invalidField = await submit();

    if (invalidField) {
      window.requestAnimationFrame(() => {
        const field = formRef.current?.elements.namedItem(invalidField);

        if (field instanceof HTMLElement) {
          field.focus();
        }
      });
    }
  }

  if (!isConfigured) {
    return <ContactFormUnavailable email={email} />;
  }

  return (
    <Card padding="none" className="min-w-0 p-4 sm:p-6 lg:p-8">
      <div className="space-y-2">
        <h3
          id="contact-form-heading"
          className="font-heading text-2xl font-semibold text-foreground"
        >
          Send a Message
        </h3>

        <p className="text-sm text-secondary">All fields are required.</p>
      </div>

      <form
        ref={formRef}
        noValidate
        onSubmit={handleSubmit}
        aria-labelledby="contact-form-heading"
        className="mt-8 space-y-5"
      >
        <fieldset
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="min-w-0 space-y-5"
        >
          <FormInput
            id="contact-name"
            name="name"
            label="Name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            required
            maxLength={contactFieldLimits.name.max}
            value={values.name}
            error={errors.name}
            onChange={(event) => updateField("name", event.target.value)}
            onBlur={() => validateField("name")}
          />

          <FormInput
            id="contact-email"
            name="email"
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            maxLength={contactFieldLimits.email.max}
            value={values.email}
            error={errors.email}
            onChange={(event) => updateField("email", event.target.value)}
            onBlur={() => validateField("email")}
          />

          <FormInput
            id="contact-subject"
            name="subject"
            label="Subject"
            type="text"
            placeholder="What would you like to discuss?"
            required
            maxLength={contactFieldLimits.subject.max}
            value={values.subject}
            error={errors.subject}
            onChange={(event) => updateField("subject", event.target.value)}
            onBlur={() => validateField("subject")}
          />

          <FormTextarea
            id="contact-message"
            name="message"
            label="Message"
            placeholder="Tell me about your opportunity or project..."
            required
            rows={6}
            maxLength={contactFieldLimits.message.max}
            showCharacterCount
            value={values.message}
            error={errors.message}
            onChange={(event) => updateField("message", event.target.value)}
            onBlur={() => validateField("message")}
          />

          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-gotcha">Leave this field empty</label>

            <input
              id="contact-gotcha"
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(event) => setHoneypot(event.target.value)}
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            size="md"
            fullWidth
            isLoading={isSubmitting}
            loadingText="Sending Message..."
            disabled={isSubmitting}
            leftIcon={<Send size={18} aria-hidden="true" />}
          >
            Send Message
          </Button>
        </fieldset>

        <ContactFormStatus state={submissionState} />

        <div className="flex items-start gap-3 border-t border-border pt-5">
          <ShieldCheck
            size={18}
            className="mt-0.5 shrink-0 text-secondary"
            aria-hidden="true"
          />

          <p className="text-xs leading-relaxed text-secondary">
            Your contact information and message are submitted through Formspree
            to help me respond to your enquiry. Please do not include passwords
            or other sensitive information. Read the{" "}
            <a
              href="https://formspree.io/legal/privacy-policy/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline underline-offset-2"
            >
              Formspree Privacy Policy
            </a>
            .
          </p>
        </div>
      </form>
    </Card>
  );
}
