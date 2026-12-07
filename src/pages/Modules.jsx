import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, Circle, Clock, Search } from "lucide-react";
import { modules, subjects } from "../data/content.js";
import { useProgress } from "../hooks/useProgress.js";
import { cx, pct } from "../lib/utils.js";
import { Bar, Chip, PageHead, ProgressRing } from "../components/ui.jsx";

export default function Modules() {
  const [params, setParams] = useSearchParams();
  const active = params.get("subject") || "all";
  const [query, setQuery] = useState("");
  const { isDone, toggle, countDone } = useProgress();

  const filtered = useMemo(() => {
    return modules.filter((m) => {
      const inSubject = active === "all" || m.subject === active;
      const q = query.trim().toLowerCase();
      const inQuery =
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.tagline.toLowerCase().includes(q) ||
        m.sections.some((s) => s.body.toLowerCase().includes(q));
      return inSubject && inQuery;
    });
  }, [active, query]);

  return (
    <div>
      <PageHead
        eyebrow="Reading room"
        title="Module notes"
        lead="Every module opens as a full note: a summary, three sections, key terminology, worked code and a checkpoint question."
      >
        <ProgressRing value={pct(countDone(modules.map((m) => m.id)), modules.length)} size={56} stroke={4.5} />
      </PageHead>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setParams({})}
            className={cx("chip transition", active === "all" && "chip-brand")}
          >
            All subjects
          </button>
          {subjects.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setParams({ subject: s.id })}
              className={cx("chip transition", active === s.id && "chip-brand")}
            >
              {s.name}
            </button>
          ))}
        </div>
        <div className="relative ml-auto w-full sm:w-64">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-mute" />
          <input
            className="input pl-9"
            placeholder="Search notes…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="grid gap-3.5 md:grid-cols-2">
        {filtered.map((m) => {
          const subject = subjects.find((s) => s.id === m.subject);
          const done = isDone(m.id);
          return (
            <article key={m.id} className="card card-hover flex flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-surface-2 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-mute">
                    {subject.short} · M{m.number}
                  </span>
                  <span className="flex items-center gap-1 font-mono text-[10px] text-ink-mute">
                    <Clock size={10} /> {m.minutes}m
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => toggle(m.id)}
                  aria-label={done ? "Mark unread" : "Mark read"}
                  className="text-ink-mute hover:text-brand"
                >
                  {done ? <CheckCircle2 size={17} style={{ color: "var(--c-good)" }} /> : <Circle size={17} />}
                </button>
              </div>

              <Link to={`/modules/${m.id}`} className="group mt-3 block">
                <h2 className="text-[18px] leading-snug group-hover:underline">{m.title}</h2>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-mute">{m.tagline}</p>
              </Link>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {m.terms.slice(0, 2).map((t) => (
                  <Chip key={t.term}>{t.term}</Chip>
                ))}
              </div>

              <div className="mt-auto flex items-center justify-between pt-5">
                <Link to={`/modules/${m.id}`} className="inline-flex items-center gap-1 text-[12.5px] font-medium text-brand-ink hover:underline">
                  Read module <ArrowRight size={13} />
                </Link>
                {done && <span className="text-[11px] text-ink-mute">read</span>}
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="card-flat px-6 py-14 text-center">
          <p className="font-display text-lg">No notes match that search</p>
          <p className="mt-1 text-[13px] text-ink-mute">Try a different keyword or clear the subject filter.</p>
        </div>
      )}

      <div className="mt-8 flex items-center gap-4 rounded-2xl border border-line bg-surface p-5">
        <div className="flex-1">
          <p className="text-[12px] text-ink-mute">
            Overall reading progress · {countDone(modules.map((m) => m.id))} of {modules.length} modules
          </p>
          <Bar value={pct(countDone(modules.map((m) => m.id)), modules.length)} className="mt-2" />
        </div>
        <ProgressRing value={pct(countDone(modules.map((m) => m.id)), modules.length)} size={40} stroke={3.5} />
      </div>
    </div>
  );
}
