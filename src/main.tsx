import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";

import "./index.css";
import App from "./App.tsx";
import { MotionProvider } from "@/components/animation/MotionProvider";

import { ErrorBoundary } from "@/components/system";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary>
      <MotionProvider>
        <App />
      </MotionProvider>
    </ErrorBoundary>
  </StrictMode>,
);
