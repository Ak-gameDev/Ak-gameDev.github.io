import { CircleAlert, CircleCheck } from "lucide-react";

import type { ContactSubmissionState } from "@/types";

import { cn } from "@/utils/cn";

interface ContactFormStatusProps {
  state: ContactSubmissionState;
}

export function ContactFormStatus({ state }: ContactFormStatusProps) {
  const isSuccess = state.status === "success";
  const isError = state.status === "error";

  return (
    <div role="status" aria-live="polite" aria-atomic="true">
      {(isSuccess || isError) && (
        <div
          className={cn(
            "flex items-start gap-3 rounded-card border p-4",
            isSuccess
              ? "border-success/30 bg-success/5"
              : "border-error/30 bg-error/5",
          )}
        >
          {isSuccess ? (
            <CircleCheck
              size={22}
              className="shrink-0 text-success"
              aria-hidden="true"
            />
          ) : (
            <CircleAlert
              size={22}
              className="shrink-0 text-red-400"
              aria-hidden="true"
            />
          )}

          <div className="min-w-0 space-y-2">
            <p
              className={cn(
                "text-sm font-semibold",
                isSuccess ? "text-success" : "text-red-400",
              )}
            >
              {isSuccess ? "Message submitted" : "Submission unsuccessful"}
            </p>

            <p className="text-sm leading-relaxed text-foreground">
              {state.message}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
