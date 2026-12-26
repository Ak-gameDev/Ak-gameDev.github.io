import { lazy, Suspense } from "react";

import AppRouter from "@/routes/AppRouter";

const DesignSystemPlayground = import.meta.env.DEV
  ? lazy(() => import("@/dev/DesignSystemPlayground"))
  : null;

function App() {
  const showPlayground =
    import.meta.env.DEV &&
    new URLSearchParams(window.location.search).has("playground");

  if (showPlayground && DesignSystemPlayground) {
    return (
      <Suspense
        fallback={
          <div className="p-6 text-secondary">Loading playground...</div>
        }
      >
        <DesignSystemPlayground />
      </Suspense>
    );
  }

  return <AppRouter />;
}

export default App;
