import type {
  ContactFormErrors,
  ContactFormValues,
  ContactServiceConfig,
  ContactSubmissionResult,
} from "@/types";

import { isContactField } from "@/utils/contactValidation";

const requestTimeout = 15000;

interface FormspreeError {
  field?: string;
  message?: string;
  code?: string;
}

interface FormspreeResponse {
  ok?: boolean;
  error?: string;
  errors?: FormspreeError[];
}

export function isContactServiceConfigured(
  config: ContactServiceConfig,
): boolean {
  if (config.provider !== "formspree" || !config.endpoint.trim()) {
    return false;
  }

  try {
    const url = new URL(config.endpoint.trim());

    return (
      url.protocol === "https:" &&
      url.hostname === "formspree.io" &&
      /^\/f\/[a-zA-Z0-9]+\/?$/.test(url.pathname) &&
      !url.username &&
      !url.password &&
      !url.port &&
      !url.search &&
      !url.hash
    );
  } catch {
    return false;
  }
}

function getResponseFieldErrors(
  data: FormspreeResponse | null,
): ContactFormErrors {
  const fieldErrors: ContactFormErrors = {};

  if (!Array.isArray(data?.errors)) {
    return fieldErrors;
  }

  for (const error of data.errors) {
    if (
      error &&
      isContactField(error.field) &&
      typeof error.message === "string"
    ) {
      fieldErrors[error.field] = error.message;
    }
  }

  return fieldErrors;
}

export async function submitContactForm(
  config: ContactServiceConfig,
  values: ContactFormValues,
  honeypot = "",
): Promise<ContactSubmissionResult> {
  if (!isContactServiceConfigured(config)) {
    return {
      success: false,
      message:
        "The contact form is currently unavailable. Please contact me directly by email.",
    };
  }

  if (honeypot.trim()) {
    return {
      success: false,
      message:
        "Your message could not be submitted. Please reload the page and try again.",
    };
  }

  const controller = new AbortController();

  const timeoutId = window.setTimeout(() => controller.abort(), requestTimeout);

  try {
    const response = await fetch(config.endpoint.trim(), {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: values.name,
        email: values.email,
        subject: values.subject,
        message: values.message,
        _gotcha: honeypot,
      }),
      signal: controller.signal,
      credentials: "omit",
      redirect: "error",
    });

    const data: FormspreeResponse | null = await response
      .json()
      .catch(() => null);

    if (response.ok && data?.ok === true) {
      return { success: true };
    }

    const fieldErrors = getResponseFieldErrors(data);

    if (Object.keys(fieldErrors).length > 0) {
      return {
        success: false,
        message: "Please review the highlighted fields and try again.",
        fieldErrors,
      };
    }

    if (response.status === 429) {
      return {
        success: false,
        message:
          "The contact service has reached a submission limit. Please try again later or contact me by email.",
      };
    }

    if (response.status === 403 || response.status === 404) {
      return {
        success: false,
        message:
          "The contact service is currently unavailable. Please contact me directly by email.",
      };
    }

    if (response.status >= 500) {
      return {
        success: false,
        message:
          "The contact service is temporarily unavailable. Please try again later.",
      };
    }

    if (response.ok) {
      return {
        success: false,
        message:
          "The service returned an unexpected response. Your message may have been received. Please contact me directly if needed.",
      };
    }

    return {
      success: false,
      message:
        "Your message could not be submitted. Please try again or contact me directly by email.",
    };
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      return {
        success: false,
        message:
          "The request timed out. Your message may have been received. Please avoid repeated submissions and contact me by email if needed.",
      };
    }

    return {
      success: false,
      message:
        "Unable to confirm submission. Please check your internet connection or contact me directly by email.",
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}
