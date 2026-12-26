import type {
  ContactField,
  ContactFormErrors,
  ContactFormValues,
} from "@/types";

export const contactFieldOrder: readonly ContactField[] = [
  "name",
  "email",
  "subject",
  "message",
];

export const contactFieldLimits = {
  name: { min: 2, max: 80 },
  email: { max: 254 },
  subject: { min: 3, max: 120 },
  message: { min: 10, max: 2000 },
} as const;

export function createEmptyContactForm(): ContactFormValues {
  return {
    name: "",
    email: "",
    subject: "",
    message: "",
  };
}

export function normalizeContactForm(
  values: ContactFormValues,
): ContactFormValues {
  return {
    name: values.name.trim(),
    email: values.email.trim(),
    subject: values.subject.trim(),
    message: values.message.trim(),
  };
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validateContactField(
  field: ContactField,
  value: string,
): string | undefined {
  const normalizedValue = value.trim();

  switch (field) {
    case "name":
      if (!normalizedValue) return "Please enter your name.";
      if (normalizedValue.length < contactFieldLimits.name.min)
        return "Name must contain at least 2 characters.";
      if (normalizedValue.length > contactFieldLimits.name.max)
        return "Name must not exceed 80 characters.";
      break;

    case "email":
      if (!normalizedValue) return "Please enter your email address.";
      if (normalizedValue.length > contactFieldLimits.email.max)
        return "Email address is too long.";
      if (!isValidEmail(normalizedValue))
        return "Please enter a valid email address.";
      break;

    case "subject":
      if (!normalizedValue) return "Please enter a subject.";
      if (normalizedValue.length < contactFieldLimits.subject.min)
        return "Subject must contain at least 3 characters.";
      if (normalizedValue.length > contactFieldLimits.subject.max)
        return "Subject must not exceed 120 characters.";
      break;

    case "message":
      if (!normalizedValue) return "Please enter your message.";
      if (normalizedValue.length < contactFieldLimits.message.min)
        return "Message must contain at least 10 characters.";
      if (normalizedValue.length > contactFieldLimits.message.max)
        return "Message must not exceed 2000 characters.";
      break;
  }

  return undefined;
}

export function validateContactForm(
  values: ContactFormValues,
): ContactFormErrors {
  const errors: ContactFormErrors = {};

  for (const field of contactFieldOrder) {
    const error = validateContactField(field, values[field]);

    if (error) {
      errors[field] = error;
    }
  }

  return errors;
}

export function hasContactFormErrors(errors: ContactFormErrors): boolean {
  return Object.values(errors).some(Boolean);
}

export function isContactField(value: unknown): value is ContactField {
  return (
    typeof value === "string" &&
    contactFieldOrder.some((field) => field === value)
  );
}
