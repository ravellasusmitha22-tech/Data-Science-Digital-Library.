import { Code2, Cpu, Download, ShieldCheck, Zap } from "lucide-react";
import CodeWorkbench, { SAMPLES } from "../components/CodeWorkbench.jsx";
import { Chip, PageHead } from "../components/ui.jsx";

const STARTER = `import numpy as np
import pandas as pd

# A small dataset to explore
df = pd.DataFrame({
    "subject": ["Data Science", "Cloud Computing", "Data Science", "Cloud Computing"],
    "scores":  [88, 74, 92, 81],
    "hours":   [14, 9, 17, 12],
})

print(df)
print()
print("mean score:", df["scores"].mean())
print("correlation:", df["scores"].corr(df["hours"]).round(3))
print()
print("top row:")
print(df.loc[df["scores"].idxmax()])
`;

export default function Playground() {
  return (
    <div>
      <PageHead
        eyebrow="Workbench"
        title="Python playground"
        lead="A real CPython interpreter compiled to WebAssembly. NumPy, pandas, SciPy, scikit-learn and Matplotlib run locally — no server, no setup, nothing leaves this device."
      >
        <div className="flex flex-wrap gap-1.5">
          <Chip tone="good">
            <ShieldCheck size={11} /> local only
          </Chip>
          <Chip>
            <Cpu size={11} /> WASM
          </Chip>
        </div>
      </PageHead>

      <CodeWorkbench
        initialCode={STARTER}
        mode="python"
        fileName="playground.py"
        samples={SAMPLES}
        eager
        height={360}
      />

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {[
          {
            icon: Zap,
            title: "First run downloads ~10 MB",
            body: "The runtime is cached by the browser afterwards, so repeat runs start immediately.",
          },
          {
            icon: Download,
            title: "Plots render inline",
            body: "Call plt.show() and the figure is captured as an image under the output panel.",
          },
          {
            icon: Code2,
            title: "State persists between runs",
            body: "Variables and imports stay in the session until you reload the page or reset it.",
          },
        ].map((c) => (
          <div key={c.title} className="card-flat p-4">
            <c.icon size={15} className="text-brand" strokeWidth={1.8} />
            <p className="mt-2.5 text-[12.5px] font-medium">{c.title}</p>
            <p className="mt-1 text-[11.5px] leading-relaxed text-ink-mute">{c.body}</p>
          </div>
        ))}
      </div>

      <section className="mt-8 rounded-2xl border border-line bg-surface-2/50 p-5">
        <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-mute">Available packages</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {["numpy", "pandas", "scipy", "scikit-learn", "matplotlib", "statistics", "math", "json", "re", "datetime", "collections"].map(
            (p) => (
              <code key={p} className="rounded-md border border-line bg-surface px-2 py-1 font-mono text-[11.5px] text-ink-soft">
                {p}
              </code>
            )
          )}
        </div>
        <p className="mt-3 text-[11.5px] leading-relaxed text-ink-mute">
          Pure-Python packages from the standard library work as expected. Compiled extensions not listed
          above are unavailable in this sandbox.
        </p>
      </section>
    </div>
  );
}
