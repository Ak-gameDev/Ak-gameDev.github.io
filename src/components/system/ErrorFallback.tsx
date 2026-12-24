import { TriangleAlert, RefreshCw, House } from "lucide-react";

import { siteConfig } from "@/data/siteConfig";

interface ErrorFallbackProps {
  error?: Error | null;
}

export function ErrorFallback({ error }: ErrorFallbackProps) {
  function reloadPage() {
    window.location.reload();
  }

  function returnHome() {
    window.location.assign(`${import.meta.env.BASE_URL}#/`);
    window.location.reload();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-16">
      <div
        role="alert"
        className="w-full max-w-lg space-y-6 rounded-card border border-border bg-surface p-6 text-center sm:p-10"
      >
        <div className="mx-auto flex size-20 items-center justify-center rounded-card border border-primary/20 bg-primary/10 text-accent">
          <TriangleAlert size={36} aria-hidden="true" />
        </div>

        <div className="space-y-3">
          <p className="text-xs font-medium tracking-widest text-accent uppercase">
            Unexpected Error
          </p>

          <h1 className="font-heading text-3xl font-semibold text-foreground sm:text-4xl">
            Something went wrong.
          </h1>

          <p className="text-sm leading-relaxed text-secondary sm:text-base">
            An unexpected error occurred while loading the portfolio. Please try
            reloading the page or returning to the homepage.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={reloadPage}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-button bg-primary-hover px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
          >
            <RefreshCw size={18} aria-hidden="true" />
            Reload Page
          </button>

          <button
            type="button"
            onClick={returnHome}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-button border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-accent"
          >
            <House size={18} aria-hidden="true" />
            Back to Home
          </button>
        </div>

        {import.meta.env.DEV && error && (
          <pre className="max-h-48 overflow-auto rounded-button border border-error/20 bg-error/5 p-4 text-left text-xs whitespace-pre-wrap text-error">
            {error.message}
          </pre>
        )}

        <p className="text-xs text-secondary">{siteConfig.name}</p>
      </div>
    </main>
  );
}
