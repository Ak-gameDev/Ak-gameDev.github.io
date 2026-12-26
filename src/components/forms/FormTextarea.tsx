import { useId } from "react";
import { CircleAlert } from "lucide-react";

import type { TextareaHTMLAttributes } from "react";

import { cn } from "@/utils/cn";

interface FormTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  hint?: string;
  showCharacterCount?: boolean;
  containerClassName?: string;
}

export function FormTextarea({
  label,
  error,
  hint,
  showCharacterCount = false,
  containerClassName,
  className,
  id,
  required,
  disabled,
  maxLength,
  value,
  rows = 6,
  ...props
}: FormTextareaProps) {
  const generatedId = useId();

  const textareaId = id ?? generatedId;
  const errorId = `${textareaId}-error`;
  const hintId = `${textareaId}-hint`;
  const counterId = `${textareaId}-counter`;

  const characterCount = typeof value === "string" ? value.length : 0;

  const hasCounter =
    showCharacterCount &&
    typeof maxLength === "number" &&
    typeof value === "string";
  const isNearLimit =
    typeof maxLength === "number" && characterCount >= maxLength * 0.9;

  const describedBy =
    [
      props["aria-describedby"],
      hint ? hintId : undefined,
      hasCounter ? counterId : undefined,
      error ? errorId : undefined,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className={cn("min-w-0 space-y-2", containerClassName)}>
      <label
        htmlFor={textareaId}
        className="block text-sm font-medium text-foreground"
      >
        {label}

        {required && (
          <span className="ml-1 text-accent" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <textarea
        {...props}
        id={textareaId}
        value={value}
        rows={rows}
        maxLength={maxLength}
        required={required}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={cn(
          "min-h-40 w-full min-w-0 resize-y rounded-button border bg-background px-4 py-3 text-base leading-relaxed text-foreground outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-secondary focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60",
          error
            ? "border-error focus:border-error focus:ring-error/20"
            : "border-border",
          className,
        )}
      />

      {(hint || hasCounter) && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          {hint && (
            <p id={hintId} className="text-xs text-secondary">
              {hint}
            </p>
          )}

          {hasCounter && (
            <span
              id={counterId}
              className={cn(
                "ml-auto text-xs tabular-nums",
                isNearLimit ? "text-warning" : "text-secondary",
              )}
            >
              {characterCount}/{maxLength}
            </span>
          )}
        </div>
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
