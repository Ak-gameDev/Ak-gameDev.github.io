import { lazy, Suspense } from "react";

const DesignSystemPlayground = import.meta.env.DEV
  ? lazy(() => import("@/dev/DesignSystemPlayground"))
  : null;

function App() {
  if (DesignSystemPlayground) {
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

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="max-w-xl space-y-4 text-center">
        <h1 className="text-4xl font-bold sm:text-5xl">
          Portfolio <span className="text-accent">Coming Soon.</span>
        </h1>

        <p className="text-secondary">
          Our portfolio foundation is ready. Website development is in progress.
        </p>
      </div>
    </main>
  );
}

export default App;
