import { useId } from "react";
import { CircleAlert } from "lucide-react";

import type { InputHTMLAttributes } from "react";

import { cn } from "@/utils/cn";

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
  containerClassName?: string;
}

export function FormInput({
  label,
  error,
  hint,
  containerClassName,
  className,
  id,
  required,
  disabled,
  ...props
}: FormInputProps) {
  const generatedId = useId();

  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  const describedBy =
    [
      props["aria-describedby"],
      hint ? hintId : undefined,
      error ? errorId : undefined,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className={cn("min-w-0 space-y-2", containerClassName)}>
      <label
        htmlFor={inputId}
        className="block text-sm font-medium text-foreground"
      >
        {label}

        {required && (
          <span className="ml-1 text-accent" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <input
        {...props}
        id={inputId}
        required={required}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={cn(
          "min-h-12 w-full min-w-0 rounded-button border bg-background px-4 py-3 text-base text-foreground outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-secondary focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60",
          error
            ? "border-error focus:border-error focus:ring-error/20"
            : "border-border",
          className,
        )}
      />

      {hint && (
        <p id={hintId} className="text-xs text-secondary">
          {hint}
        </p>
      )}

      {error && (
        <p id={errorId} className="flex items-start gap-2 text-sm text-red-400">
          <CircleAlert
            size={16}
            className="mt-0.5 shrink-0"
            aria-hidden="true"
          />

          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
