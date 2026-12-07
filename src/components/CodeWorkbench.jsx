import { useEffect, useMemo, useRef, useState } from "react";
import yaml from "js-yaml";
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
  Trash2,
} from "lucide-react";
import { usePyodide } from "../hooks/usePyodide.js";
import { cx } from "../lib/utils.js";
import { Chip } from "./ui.jsx";

const SAMPLES = [
  {
    label: "Vectorised stats",
    code: `import numpy as np

marks = np.array([72, 85, 91, 64, 78, 95, 58, 83])
z = (marks - marks.mean()) / marks.std()

print("mean   :", round(float(marks.mean()), 2))
print("median :", float(np.median(marks)))
print("std    :", round(float(marks.std(ddof=1)), 2))
print("z-score:", np.round(z, 2))
print("above mean:", marks[marks > marks.mean()])`,
  },
  {
    label: "pandas groupby",
    code: `import pandas as pd

df = pd.DataFrame({
    "dept": ["DS", "DS", "CC", "CC", "DS", "CC"],
    "marks": [88, 92, 74, 81, 67, 95],
})

print(df.groupby("dept")["marks"].agg(["count", "mean", "max"]).round(1))
print()
print(df.sort_values("marks", ascending=False).head(3))`,
  },
  {
    label: "Matplotlib chart",
    code: `import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(3)
x = np.linspace(0, 10, 40)
y = 2.4 * x + rng.normal(0, 1.6, 40)

fig, ax = plt.subplots(figsize=(6, 3.4))
ax.scatter(x, y, s=18, color="#4740d6", alpha=0.8)
m, c = np.polyfit(x, y, 1)
ax.plot(x, m * x + c, color="#b6761c", lw=2)
ax.set(title=f"y = {m:.2f}x + {c:.2f}", xlabel="x", ylabel="y")
ax.spines[["top", "right"]].set_visible(False)
plt.tight_layout()
plt.show()`,
  },
  {
    label: "scikit-learn",
    code: `from sklearn.datasets import make_regression
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import r2_score

X, y = make_regression(n_samples=200, n_features=3, noise=12, random_state=0)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=0)

model = LinearRegression().fit(X_tr, y_tr)
print("R2 :", round(r2_score(y_te, model.predict(X_te)), 3))
print("coef:", model.coef_.round(2))`,
  },
];

function YamlResult({ doc }) {
  const documents = Array.isArray(doc) ? doc : [doc];
  return (
    <div className="space-y-2">
      {documents.map((d, i) => (
        <div key={i} className="rounded-lg border border-[#22304a] bg-[#111b2b] p-3">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#7c8aa3]">
            document {i + 1}
          </p>
          <p className="mt-1 font-mono text-[12px] text-[#9fe3c4]">
            {d?.kind ? `${d.kind} · ${d?.metadata?.name || "unnamed"}` : "mapping"}
          </p>
          <pre className="mt-2 max-h-52 overflow-auto font-mono text-[11.5px] leading-relaxed text-[#c7cfdb]">
            {JSON.stringify(d, null, 2)}
          </pre>
        </div>
      ))}
    </div>
  );
}

export default function CodeWorkbench({
  initialCode,
  mode = "python",
  fileName,
  samples = [],
  eager = true,
  height = 340,
}) {
  const [code, setCode] = useState(initialCode ?? "");
  const [result, setResult] = useState(null);
  const [running, setRunning] = useState(false);
  const [activeSample, setActiveSample] = useState(null);
  const outputRef = useRef(null);
  const { status, progress, error, run, boot } = usePyodide({ eager: eager && mode === "python" });

  useEffect(() => setCode(initialCode ?? ""), [initialCode]);

  const lineCount = useMemo(() => code.split("\n").length, [code]);
  const ok = result?.ok;

  const execute = async () => {
    if (mode === "yaml") {
      try {
        const doc = yaml.loadAll(code);
        setResult({
          ok: true,
          text: `${doc.length} document${doc.length === 1 ? "" : "s"} parsed successfully.`,
          yaml: doc.length === 1 ? doc[0] : doc,
          ms: 0,
        });
      } catch (err) {
        setResult({
          ok: false,
          text: `${err.name}: ${err.message}\n\n${err.mark ? `line ${err.mark.line + 1}, column ${err.mark.column + 1}` : ""}`,
        });
      }
      return;
    }

    setRunning(true);
    setResult(null);
    const res = await run(code);
    setResult(res);
    setRunning(false);
    requestAnimationFrame(() => {
      outputRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  };

  const onKeyDown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      execute();
    }
    if (e.key === "Tab") {
      e.preventDefault();
      const el = e.target;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const next = `${code.slice(0, start)}    ${code.slice(end)}`;
      setCode(next);
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + 4;
      });
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-md bg-surface-2 text-ink-mute">
            <Terminal size={13} />
          </span>
          <span className="font-mono text-[11px] text-ink-soft">{fileName || (mode === "yaml" ? "manifest.yaml" : "script.py")}</span>
          <Chip>{mode === "yaml" ? "YAML" : "Python 3.12 · WASM"}</Chip>
        </div>
        <div className="flex items-center gap-1.5">
          <StatusPill status={mode === "yaml" ? "ready" : status} error={error} progress={progress} />
          <button
            type="button"
            onClick={() => {
              setCode(initialCode ?? "");
              setResult(null);
            }}
            className="rounded-md p-1.5 text-ink-mute transition hover:bg-surface-2 hover:text-ink"
            title="Reset code"
          >
            <RotateCcw size={14} />
          </button>
          <button
            type="button"
            onClick={() => setResult(null)}
            className="rounded-md p-1.5 text-ink-mute transition hover:bg-surface-2 hover:text-ink"
            title="Clear output"
          >
            <Trash2 size={14} />
          </button>
          <button type="button" onClick={execute} disabled={running} className="btn btn-brand btn-sm">
            {running ? <Loader2 size={13} className="animate-spin" /> : <Play size={13} />}
            {mode === "yaml" ? "Validate" : "Run"}
          </button>
        </div>
      </div>

      {mode === "python" && status === "error" && (
        <div className="flex items-start gap-2 border-b border-line bg-surface-2 px-4 py-2.5 text-[12px] text-ink-soft">
          <AlertTriangle size={14} className="mt-0.5 shrink-0" style={{ color: "var(--c-bad)" }} />
          <span>
            {error} The editor still works — reconnect to run code.{" "}
            <button type="button" onClick={() => boot()} className="underline">Retry</button>
          </span>
        </div>
      )}

      {samples.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 border-b border-line px-4 py-2">
          <span className="mr-1 flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink-mute">
            <Sparkles size={10} /> examples
          </span>
          {samples.map((s, i) => (
            <button
              key={s.label}
              type="button"
              onClick={() => {
                setCode(s.code);
                setActiveSample(i);
                setResult(null);
              }}
              className={cx(
                "rounded-full border px-2.5 py-1 text-[11.5px] transition",
                activeSample === i
                  ? "border-transparent bg-brand-soft text-brand-ink"
                  : "border-line text-ink-mute hover:text-ink"
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}

      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        onKeyDown={onKeyDown}
        spellCheck={false}
        style={{ height, minHeight: 220 }}
        className="code-editor scroll-thin rounded-none border-0 focus:outline-none"
        aria-label="Code editor"
      />

      <div className="flex items-center justify-between border-t border-line bg-[#0d1420] px-4 py-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#67758e]">
          {lineCount} lines · {mode === "yaml" ? "yaml 1.2" : "pyodide 0.26"}
        </span>
        <span className="font-mono text-[10px] text-[#67758e]">ctrl / ⌘ + enter to run</span>
      </div>

      <div ref={outputRef} className="border-t border-line bg-[#0a1119]">
        <div className="flex items-center justify-between px-4 py-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#67758e]">output</span>
          {result?.ms ? <span className="font-mono text-[10px] text-[#67758e]">{result.ms} ms</span> : null}
        </div>
        <div className="max-h-[420px] overflow-auto px-4 pb-5">
          {!result && !running && (
            <p className="font-mono text-[12px] text-[#67758e]">
              {mode === "yaml" ? "Validate the manifest to inspect the parsed objects." : "Run the script to see stdout, errors and plots here."}
            </p>
          )}
          {running && (
            <p className="flex items-center gap-2 font-mono text-[12px] text-[#8b98ae]">
              <Loader2 size={12} className="animate-spin" /> executing…
            </p>
          )}
          {result && (
            <div className="space-y-3">
              {mode === "yaml" && result.ok && result.yaml ? (
                <YamlResult doc={result.yaml} />
              ) : (
                <pre
                  className={cx(
                    "whitespace-pre-wrap font-mono text-[12px] leading-[1.75]",
                    formatOutputClass(result)
                  )}
                >
                  {result.ok ? result.text : `Traceback\n${result.text}`}
                </pre>
              )}
              {result.images?.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`Plot output ${i + 1}`}
                  className="max-w-full rounded-lg border border-[#22304a] bg-white p-2"
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function formatOutputClass(result) {
  if (result.ok) return "text-[#cfe7d9]";
  return "text-[#f0a6a6]";
}

function StatusPill({ status, error, progress }) {
  if (status === "ready")
    return (
      <span className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#7fbf9b]">
        <CheckCircle2 size={11} /> runtime ready
      </span>
    );
  if (status === "loading")
    return (
      <span className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#d8b071]">
        <Loader2 size={11} className="animate-spin" /> {progress || "starting"}
      </span>
    );
  if (status === "error")
    return (
      <span className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#e09191]">
        <AlertTriangle size={11} /> offline
      </span>
    );
  return <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-mute">idle</span>;
}

export { SAMPLES };
