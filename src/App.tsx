import { motion } from "motion/react";
import { CheckCircle, GitBranch, Code } from "lucide-react";

function App() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center shadow-2xl"
      >
        <CheckCircle className="mx-auto mb-6 text-emerald-400" size={64} />

        <h1 className="mb-3 text-4xl font-bold">Portfolio Project</h1>

        <p className="mb-8 text-slate-400">Development environment is ready.</p>

        <div className="flex flex-wrap justify-center gap-3">
          {[
            "React",
            "TypeScript",
            "Vite",
            "Tailwind CSS",
            "Motion",
            "Lucide",
          ].map((technology) => (
            <span
              key={technology}
              className="rounded-lg bg-slate-800 px-4 py-2 text-sm"
            >
              {technology}
            </span>
          ))}
        </div>

        <div className="mt-8 flex justify-center gap-6 text-slate-400">
          <GitBranch size={24} />
          <Code size={24} />
        </div>
      </motion.div>
    </main>
  );
}

export default App;
