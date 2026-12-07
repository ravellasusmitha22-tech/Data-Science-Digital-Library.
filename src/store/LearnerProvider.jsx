import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const KEY = "library-learner-v1";
const LearnerContext = createContext(null);

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return {
      targetRole: parsed?.targetRole || "",
      savedHackathons: Array.isArray(parsed?.savedHackathons) ? parsed.savedHackathons : [],
      name: parsed?.name || "",
    };
  } catch {
    return { targetRole: "", savedHackathons: [], name: "" };
  }
}

export function LearnerProvider({ children }) {
  const [state, setState] = useState(read);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {}
  }, [state]);

  const setTargetRole = useCallback(
    (targetRole) => setState((s) => ({ ...s, targetRole })),
    []
  );

  const toggleSaved = useCallback((id) => {
    setState((s) => ({
      ...s,
      savedHackathons: s.savedHackathons.includes(id)
        ? s.savedHackathons.filter((x) => x !== id)
        : [...s.savedHackathons, id],
    }));
  }, []);

  const setName = useCallback((name) => setState((s) => ({ ...s, name })), []);

  const value = useMemo(
    () => ({ ...state, setTargetRole, toggleSaved, setName }),
    [state, setTargetRole, toggleSaved, setName]
  );

  return <LearnerContext.Provider value={value}>{children}</LearnerContext.Provider>;
}

export function useLearner() {
  const ctx = useContext(LearnerContext);
  if (!ctx) throw new Error("useLearner must be used inside LearnerProvider");
  return ctx;
}
