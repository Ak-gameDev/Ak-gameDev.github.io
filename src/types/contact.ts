export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactField = keyof ContactFormValues;

export type ContactFormErrors = Partial<Record<ContactField, string>>;

export type ContactSubmissionState =
  | {
      status: "idle";
    }
  | {
      status: "submitting";
    }
  | {
      status: "success";
      message: string;
    }
  | {
      status: "error";
      message: string;
    };

export interface ContactServiceConfig {
  provider: "formspree";
  endpoint: string;
}

export type ContactSubmissionResult =
  | {
      success: true;
    }
  | {
      success: false;
      message: string;
      fieldErrors?: ContactFormErrors;
    };
