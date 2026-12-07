import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Clock, FlaskConical } from "lucide-react";
import { labs, modules, subjectById } from "../data/content.js";
import { useProgress } from "../hooks/useProgress.js";
import { pct } from "../lib/utils.js";
import { Bar, Chip, Empty, PageHead, ProgressRing } from "../components/ui.jsx";

export default function SubjectDetail() {
  const { id } = useParams();
  const subject = subjectById(id);
  const { isDone, toggle, countDone } = useProgress();

  if (!subject) {
    return (
      <Empty title="Subject not found" hint="That course code is not in the catalogue." />
    );
  }

  const mods = modules.filter((m) => m.subject === id);
  const labList = labs.filter((l) => l.subject === id);
  const ids = [...mods.map((m) => m.id), ...labList.map((l) => l.id)];
  const progress = pct(countDone(ids), ids.length);

  return (
    <div>
      <Link to="/subjects" className="mb-6 inline-flex items-center gap-1.5 text-[12.5px] text-ink-mute hover:text-ink">
        <ArrowLeft size={14} /> All subjects
      </Link>

      <PageHead
        eyebrow={`${subject.code} · ${subject.semester}`}
        title={subject.name}
        lead={subject.blurb}
      >
        <div className="flex items-center gap-4">
          <ProgressRing value={progress} size={58} stroke={4.5} />
          <div className="text-[12px] leading-relaxed text-ink-mute">
            <p className="font-medium text-ink">{countDone(ids)} of {ids.length} complete</p>
            <p>{subject.modules} modules · {subject.labs} labs</p>
          </div>
        </div>
      </PageHead>

      <div className="mb-10 grid gap-3 sm:grid-cols-3">
        <div className="card-flat p-4">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-mute">Faculty</p>
          <p className="mt-1.5 text-[14px]">{subject.faculty}</p>
        </div>
        <div className="card-flat p-4">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-mute">Outcome</p>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-soft">{subject.outcome}</p>
        </div>
        <div className="card-flat p-4">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-mute">Topics</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {subject.topics.map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
        </div>
      </div>

      <section className="mb-10">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-[22px]">Module notes</h2>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-mute">
            {mods.length} modules
          </span>
        </div>
        <div className="overflow-hidden rounded-2xl border border-line bg-surface">
          {mods.map((m, i) => {
            const done = isDone(m.id);
            return (
              <div
                key={m.id}
                className={`flex items-center gap-4 px-5 py-4 transition hover:bg-surface-2/60 ${
                  i > 0 ? "border-t border-line" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(m.id)}
                  aria-label={done ? "Mark unread" : "Mark read"}
                  className="shrink-0 text-ink-mute hover:text-brand"
                >
                  {done ? <CheckCircle2 size={18} style={{ color: "var(--c-good)" }} /> : <Circle size={18} />}
                </button>
                <span className="w-7 shrink-0 font-display text-[15px] tabular-nums text-ink-mute">
                  {String(m.number).padStart(2, "0")}
                </span>
                <Link to={`/modules/${m.id}`} className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-medium hover:underline">{m.title}</p>
                  <p className="truncate text-[12px] text-ink-mute">{m.tagline}</p>
                </Link>
                <span className="hidden shrink-0 items-center gap-1 font-mono text-[10.5px] text-ink-mute sm:flex">
                  <Clock size={11} /> {m.minutes}m
                </span>
                <Link to={`/modules/${m.id}`} className="shrink-0 text-ink-mute hover:text-ink" aria-label="Open module">
                  <ArrowRight size={16} />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-[22px]">Lab experiments</h2>
          <Link to={`/labs?subject=${id}`} className="text-[12px] text-brand-ink hover:underline">
            full directory
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {labList.map((l) => {
            const done = isDone(l.id);
            return (
              <Link key={l.id} to={`/labs/${l.id}`} className="card card-hover flex flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-mute">
                    Lab {String(l.number).padStart(2, "0")}
                  </span>
                  {done ? (
                    <Chip tone="good">
                      <CheckCircle2 size={11} /> done
                    </Chip>
                  ) : (
                    <Chip>{l.difficulty}</Chip>
                  )}
                </div>
                <h3 className="mt-2 text-[15px] font-medium leading-snug">{l.title}</h3>
                <p className="mt-1.5 text-[12px] leading-relaxed text-ink-mute">{l.goal}</p>
                <div className="mt-auto flex items-center gap-3 pt-4 text-[11px] text-ink-mute">
                  <span className="flex items-center gap-1">
                    <FlaskConical size={11} /> {l.parts} parts
                  </span>
                  <span className="flex items-center gap-1">
                    <ArrowRight size={11} /> open
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
