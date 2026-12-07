import { useCallback, useEffect, useState } from "react";

const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";
const PACKAGES = ["numpy", "pandas", "matplotlib", "scipy", "scikit-learn"];

let loaderPromise = null;

function loadScript(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve();
      return;
    }
    const el = document.createElement("script");
    el.src = src;
    el.async = true;
    el.onload = () => resolve();
    el.onerror = () => reject(new Error("Could not download the Python runtime."));
    document.head.appendChild(el);
  });
}

/**
 * Lazily boots Pyodide in the browser. The runtime is ~10 MB on first load and is
 * cached by the browser afterwards. Nothing is fetched until the playground mounts.
 */
export function usePyodide({ eager = true } = {}) {
  const [status, setStatus] = useState("idle"); // idle | loading | ready | error
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState("");

  const boot = useCallback(async () => {
    if (loaderPromise) {
      try {
        const py = await loaderPromise;
        setStatus("ready");
        return py;
      } catch (err) {
        setError(err.message || "Python failed to start.");
        setStatus("error");
        return null;
      }
    }

    setStatus("loading");
    setProgress("Downloading Python runtime…");

    loaderPromise = (async () => {
      await loadScript(PYODIDE_URL);
      if (!window.loadPyodide) throw new Error("Python runtime unavailable.");
      setProgress("Starting interpreter…");
      const py = await window.loadPyodide({
        indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/",
      });
      setProgress("Loading NumPy, pandas, SciPy, scikit-learn…");
      await py.loadPackage(PACKAGES);
      py.runPython(`
import sys, io, matplotlib
matplotlib.use("agg")
import matplotlib.pyplot as plt
_stdout = io.StringIO()
sys.stdout = _stdout
`);
      return py;
    })();

    try {
      const py = await loaderPromise;
      setStatus("ready");
      setProgress("");
      return py;
    } catch (err) {
      loaderPromise = null;
      setError(err.message || "Python failed to start.");
      setStatus("error");
      setProgress("");
      return null;
    }
  }, []);

  useEffect(() => {
    if (eager) boot();
  }, [boot, eager]);

  const run = useCallback(
    async (code) => {
      const py = await boot();
      if (!py) return { ok: false, text: error || "Python is not available." };

      const started = performance.now();
      try {
        py.runPython(`
import io, sys, base64
_stdout = io.StringIO()
sys.stdout = _stdout
plt.close("all")
`);
        await py.runPythonAsync(code);
        const text = py.runPython("_stdout.getvalue()");
        let images = [];
        try {
          images = py.runPython(`
import matplotlib.pyplot as _plt, io as _io, base64 as _b64
_imgs = []
for _num in _plt.get_fignums():
    _fig = _plt.figure(_num)
    _buf = _io.BytesIO()
    _fig.savefig(_buf, format="png", dpi=110, bbox_inches="tight")
    _imgs.append("data:image/png;base64," + _b64.b64encode(_buf.getvalue()).decode())
_plt.close("all")
_imgs
`).toJs();
        } catch {
          images = [];
        }
        return {
          ok: true,
          text: text || "Script finished with no output.",
          images,
          ms: Math.round(performance.now() - started),
        };
      } catch (err) {
        const message = String(err.message || err);
        return { ok: false, text: message.split("\n").slice(-14).join("\n") };
      }
    },
    [boot, error]
  );

  return { status, error, progress, run, boot };
}
