import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, FlaskConical, Timer } from "lucide-react";
import { labs, subjects } from "../data/content.js";
import { useProgress } from "../hooks/useProgress.js";
import { cx, pct } from "../lib/utils.js";
import { Bar, Chip, PageHead, ProgressRing } from "../components/ui.jsx";

const DIFFICULTIES = ["All levels", "Warm-up", "Core", "Applied"];

export default function Labs() {
  const [params, setParams] = useSearchParams();
  const subject = params.get("subject") || "all";
  const difficulty = params.get("level") || "All levels";
  const { isDone, countDone } = useProgress();

  const filtered = useMemo(
    () =>
      labs.filter(
        (l) =>
          (subject === "all" || l.subject === subject) &&
          (difficulty === "All levels" || l.difficulty === difficulty)
      ),
    [subject, difficulty]
  );

  const update = (key, value) => {
    const next = Object.fromEntries(params.entries());
    if (!value || value === "all" || value === "All levels") delete next[key];
    else next[key] = value;
    setParams(next);
  };

  return (
    <div>
      <PageHead
        eyebrow="Experiments"
        title="Lab directory"
        lead="Ten Python experiments that execute in your browser, and six cloud manifests validated against a real parser. Nothing to install."
      >
        <div className="flex items-center gap-3">
          <ProgressRing value={pct(countDone(labs.map((l) => l.id)), labs.length)} size={54} stroke={4.5} />
          <p className="text-[12px] leading-relaxed text-ink-mute">
            <span className="block font-medium text-ink">
              {countDone(labs.map((l) => l.id))} of {labs.length}
            </span>
            completed
          </p>
        </div>
      </PageHead>

      <div className="mb-6 space-y-3">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => update("subject", "all")}
            className={cx("chip transition", subject === "all" && "chip-brand")}
          >
            All subjects
          </button>
          {subjects.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => update("subject", s.id)}
              className={cx("chip transition", subject === s.id && "chip-brand")}
            >
              {s.name} · {labs.filter((l) => l.subject === s.id).length}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {DIFFICULTIES.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => update("level", d)}
              className={cx(
                "rounded-full px-2.5 py-1 text-[11.5px] transition",
                difficulty === d ? "bg-ink text-paper" : "text-ink-mute hover:text-ink"
              )}
            >
              {d}
            </button>
          ))}
          <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.14em] text-ink-mute">
            {filtered.length} results
          </span>
        </div>
      </div>

      <div className="grid gap-3.5 md:grid-cols-2">
        {filtered.map((l) => {
          const s = subjects.find((x) => x.id === l.subject);
          const done = isDone(l.id);
          return (
            <Link key={l.id} to={`/labs/${l.id}`} className="card card-hover flex flex-col p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-surface-2 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-mute">
                    {s.short} · Lab {String(l.number).padStart(2, "0")}
                  </span>
                  <Chip>{l.difficulty}</Chip>
                </div>
                {done && (
                  <CheckCircle2 size={17} style={{ color: "var(--c-good)" }} aria-label="completed" />
                )}
              </div>

              <h2 className="mt-3 text-[17px] leading-snug">{l.title}</h2>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-mute">{l.goal}</p>

              <div className="mt-auto flex items-center justify-between pt-5">
                <span className="flex items-center gap-3 text-[11px] text-ink-mute">
                  <span className="flex items-center gap-1">
                    <FlaskConical size={11} /> {l.parts} parts
                  </span>
                  <span className="flex items-center gap-1">
                    <Timer size={11} /> {l.difficulty === "Applied" ? "45 min" : l.difficulty === "Core" ? "30 min" : "20 min"}
                  </span>
                  <span className="font-mono uppercase">{l.subject === "data-science" ? "python" : "yaml"}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[12px] font-medium text-brand-ink">
                  open <ArrowRight size={13} />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-8 rounded-2xl border border-line bg-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[12px] font-medium">Lab completion</p>
            <p className="text-[11.5px] text-ink-mute">
              {countDone(labs.map((l) => l.id))} of {labs.length} experiments marked complete
            </p>
          </div>
          <div className="w-full sm:w-64">
            <Bar value={pct(countDone(labs.map((l) => l.id)), labs.length)} />
          </div>
        </div>
      </div>
    </div>
  );
}
