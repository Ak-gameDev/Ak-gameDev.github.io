import { useState } from "react";
import {
  LayoutDashboard,
  Layers,
  LayoutTemplate,
  Zap,
  Database,
  Menu,
  X,
} from "lucide-react";

import { cn } from "@/utils/cn";

import PlaygroundOverview from "./PlaygroundOverview";
import DataModelsPreview from "./DataModelsPreview";

import DesignSystemPage from "@/pages/DesignSystemPage";
import LayoutPreviewPage from "@/pages/LayoutPreviewPage";
import AnimationPreviewPage from "@/pages/AnimationPreviewPage";

const tabs = [
  {
    id: "overview",
    label: "Overview",
    icon: LayoutDashboard,
    component: PlaygroundOverview,
  },
  {
    id: "components",
    label: "UI Components",
    icon: Layers,
    component: DesignSystemPage,
  },
  {
    id: "layouts",
    label: "Layout Components",
    icon: LayoutTemplate,
    component: LayoutPreviewPage,
  },
  {
    id: "animations",
    label: "Animations",
    icon: Zap,
    component: AnimationPreviewPage,
  },
  {
    id: "data",
    label: "Data Models",
    icon: Database,
    component: DataModelsPreview,
  },
] as const;

type PlaygroundTab = (typeof tabs)[number]["id"];

export default function DesignSystemPlayground() {
  const [activeTab, setActiveTab] = useState<PlaygroundTab>("overview");
  const [menuOpen, setMenuOpen] = useState(false);

  const activePage = tabs.find((tab) => tab.id === activeTab) ?? tabs[0];

  const ActiveComponent = activePage.component;

  function selectTab(tab: PlaygroundTab) {
    setActiveTab(tab);
    setMenuOpen(false);

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-border bg-surface px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <Layers size={24} className="text-accent" />

          <div>
            <p className="font-heading font-bold">Design System</p>

            <p className="text-xs text-secondary">Midnight Indigo</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden rounded-button border border-primary/30 bg-primary/10 px-3 py-1 text-xs text-accent sm:inline-flex">
            Development
          </span>

          <button
            type="button"
            aria-label={
              menuOpen ? "Close playground menu" : "Open playground menu"
            }
            aria-expanded={menuOpen}
            aria-controls="playground-sidebar"
            className="rounded-button p-2 hover:bg-surface-elevated lg:hidden"
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <div className="lg:grid lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside
          id="playground-sidebar"
          className={cn(
            "border-b border-border bg-surface p-4",
            "lg:sticky lg:top-16 lg:block lg:h-[calc(100dvh-4rem)]",
            "lg:overflow-y-auto lg:border-r lg:border-b-0",
            menuOpen ? "block" : "hidden",
          )}
        >
          <p className="mb-4 px-3 text-xs font-medium tracking-widest text-secondary">
            PLAYGROUND
          </p>

          <nav aria-label="Design system navigation" className="space-y-1">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                aria-current={activeTab === id ? "page" : undefined}
                onClick={() => selectTab(id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-button px-3 py-3",
                  "text-left text-sm font-medium transition-colors",
                  activeTab === id
                    ? "bg-primary/15 text-accent"
                    : "text-secondary hover:bg-surface-elevated hover:text-foreground",
                )}
              >
                <Icon size={18} />
                {label}
              </button>
            ))}
          </nav>

          <div className="mt-8 border-t border-border px-3 pt-4">
            <p className="text-xs text-secondary">Portfolio Design System</p>

            <p className="mt-1 text-xs text-secondary">Development Preview</p>
          </div>
        </aside>

        <div className="min-w-0">
          <ActiveComponent key={activeTab} />
        </div>
      </div>
    </div>
  );
}
