import { useEffect, useRef, useState } from "react";

import type {
  ContactField,
  ContactFormErrors,
  ContactFormValues,
  ContactServiceConfig,
  ContactSubmissionState,
} from "@/types";

import {
  isContactServiceConfigured,
  submitContactForm,
} from "@/services/contactService";

import {
  contactFieldOrder,
  createEmptyContactForm,
  hasContactFormErrors,
  normalizeContactForm,
  validateContactField,
  validateContactForm,
} from "@/utils/contactValidation";

export function useContactForm(config: ContactServiceConfig) {
  const [values, setValues] = useState<ContactFormValues>(
    createEmptyContactForm,
  );
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submissionState, setSubmissionState] =
    useState<ContactSubmissionState>({ status: "idle" });
  const [honeypot, setHoneypot] = useState("");

  const submissionLock = useRef(false);
  const isMounted = useRef(false);

  useEffect(() => {
    isMounted.current = true;

    return () => {
      isMounted.current = false;
    };
  }, []);

  const isConfigured = isContactServiceConfigured(config);
  const isSubmitting = submissionState.status === "submitting";

  function updateField(field: ContactField, value: string) {
    if (submissionLock.current) {
      return;
    }

    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => {
      if (!previous[field]) {
        return previous;
      }

      return {
        ...previous,
        [field]: validateContactField(field, value),
      };
    });

    setSubmissionState((previous) =>
      previous.status === "idle" ? previous : { status: "idle" },
    );
  }

  function validateField(field: ContactField) {
    if (submissionLock.current) {
      return;
    }

    const error = validateContactField(field, values[field]);

    setErrors((previous) => ({
      ...previous,
      [field]: error,
    }));
  }

  async function submit(): Promise<ContactField | undefined> {
    if (submissionLock.current || !isConfigured) {
      return undefined;
    }

    const normalizedValues = normalizeContactForm(values);
    const validationErrors = validateContactForm(normalizedValues);

    setErrors(validationErrors);

    if (hasContactFormErrors(validationErrors)) {
      setSubmissionState({ status: "idle" });

      return contactFieldOrder.find((field) =>
        Boolean(validationErrors[field]),
      );
    }

    submissionLock.current = true;

    setSubmissionState({ status: "submitting" });

    try {
      const result = await submitContactForm(
        config,
        normalizedValues,
        honeypot,
      );

      if (!isMounted.current) {
        return undefined;
      }

      if (result.success) {
        setValues(createEmptyContactForm());
        setErrors({});
        setHoneypot("");

        setSubmissionState({
          status: "success",
          message:
            "Thank you! Your message has been submitted successfully. I'll get back to you as soon as possible.",
        });

        return undefined;
      }

      setErrors(result.fieldErrors ?? {});

      setSubmissionState({
        status: "error",
        message: result.message,
      });

      return contactFieldOrder.find((field) =>
        Boolean(result.fieldErrors?.[field]),
      );
    } catch {
      if (isMounted.current) {
        setSubmissionState({
          status: "error",
          message:
            "Something went wrong. Please try again or contact me directly by email.",
        });
      }

      return undefined;
    } finally {
      submissionLock.current = false;
    }
  }

  function resetForm() {
    if (submissionLock.current) {
      return;
    }

    setValues(createEmptyContactForm());
    setErrors({});
    setHoneypot("");
    setSubmissionState({ status: "idle" });
  }

  return {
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
    resetForm,
  };
}
