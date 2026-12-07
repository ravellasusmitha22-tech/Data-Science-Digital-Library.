import { useCallback, useEffect, useState } from "react";

const KEY = "library-progress-v1";

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function useProgress() {
  const [state, setState] = useState(read);

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === KEY) setState(read());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const persist = useCallback((next) => {
    setState(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
  }, []);

  const toggle = useCallback(
    (id) => {
      setState((prev) => {
        const next = { ...prev, [id]: !prev[id] };
        try {
          localStorage.setItem(KEY, JSON.stringify(next));
        } catch {}
        return next;
      });
    },
    []
  );

  const markAll = useCallback(
    (ids, value) => {
      setState((prev) => {
        const next = { ...prev };
        ids.forEach((id) => {
          next[id] = value;
        });
        try {
          localStorage.setItem(KEY, JSON.stringify(next));
        } catch {}
        return next;
      });
    },
    []
  );

  const reset = useCallback(() => persist({}), [persist]);

  const isDone = useCallback((id) => Boolean(state[id]), [state]);
  const countDone = useCallback(
    (ids) => ids.reduce((n, id) => n + (state[id] ? 1 : 0), 0),
    [state]
  );

  return { state, toggle, markAll, reset, isDone, countDone };
}
