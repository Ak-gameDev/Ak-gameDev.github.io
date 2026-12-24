import { Outlet } from "react-router-dom";

import { BackToTop } from "@/components/common";

import { siteConfig } from "@/data/siteConfig";

import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <a
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();

          document.getElementById("main-content")?.focus();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-button focus:bg-primary-hover focus:px-4 focus:py-3 focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1} className="min-w-0 flex-1">
        <Outlet />
      </main>

      <Footer />

      {siteConfig.features.backToTop && <BackToTop />}
    </div>
  );
}
