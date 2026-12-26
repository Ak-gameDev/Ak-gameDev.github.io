import { useState } from "react";
import { Check, Share2 } from "lucide-react";

import { Button } from "@/components/common";

interface ShareProjectButtonProps {
  title: string;
  description: string;
}

type ShareStatus = "idle" | "copied" | "shared" | "error";

export function ShareProjectButton({
  title,
  description,
}: ShareProjectButtonProps) {
  const [status, setStatus] = useState<ShareStatus>("idle");
  const [isSharing, setIsSharing] = useState(false);

  async function shareProject() {
    if (isSharing) {
      return;
    }

    const url = window.location.href;

    setIsSharing(true);
    setStatus("idle");

    try {
      const shareData = { title, text: description, url };

      if (
        typeof navigator.share === "function" &&
        (!navigator.canShare || navigator.canShare(shareData))
      ) {
        await navigator.share(shareData);
        setStatus("shared");
      } else {
        await navigator.clipboard.writeText(url);
        setStatus("copied");
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }

      try {
        await navigator.clipboard.writeText(url);
        setStatus("copied");
      } catch {
        setStatus("error");
      }
    } finally {
      setIsSharing(false);
    }
  }

  return (
    <div className="space-y-2">
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={shareProject}
        disabled={isSharing}
        leftIcon={
          status === "copied" ? (
            <Check size={16} aria-hidden="true" />
          ) : (
            <Share2 size={16} aria-hidden="true" />
          )
        }
      >
        {status === "copied" ? "Link Copied" : "Share Project"}
      </Button>

      <p role="status" aria-live="polite" className="sr-only">
        {status === "copied" && "Project link copied to clipboard."}
        {status === "shared" && "Share action completed."}
        {status === "error" && "Unable to share the project."}
      </p>

      {status === "error" && (
        <p className="max-w-48 text-xs text-secondary">
          Please copy the URL from your browser's address bar.
        </p>
      )}
    </div>
  );
}
