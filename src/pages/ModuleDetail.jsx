import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Circle, Clock, Lightbulb, Quote } from "lucide-react";
import { moduleById, modules, subjectById } from "../data/content.js";
import { useProgress } from "../hooks/useProgress.js";
import CodeBlock from "../components/CodeBlock.jsx";
import { Chip, Empty } from "../components/ui.jsx";

export default function ModuleDetail() {
  const { id } = useParams();
  const mod = moduleById(id);
  const { isDone, toggle } = useProgress();
  const [revealed, setRevealed] = useState(false);

  if (!mod) return <Empty title="Module not found" hint="Return to the module index to pick a note." />;

  const subject = subjectById(mod.subject);
  const siblings = modules.filter((m) => m.subject === mod.subject);
  const index = siblings.findIndex((m) => m.id === mod.id);
  const prev = siblings[index - 1];
  const next = siblings[index + 1];
  const done = isDone(mod.id);

  return (
    <div className="mx-auto max-w-[820px]">
      <Link
        to={`/subjects/${mod.subject}`}
        className="mb-6 inline-flex items-center gap-1.5 text-[12.5px] text-ink-mute hover:text-ink"
      >
        <ArrowLeft size={14} /> {subject.name}
      </Link>

      <header className="border-b border-line pb-7">
        <div className="flex flex-wrap items-center gap-2">
          <Chip tone="brand">
            Module {String(mod.number).padStart(2, "0")}
          </Chip>
          <Chip>{subject.code}</Chip>
          <span className="flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-[0.13em] text-ink-mute">
            <Clock size={11} /> {mod.minutes} min read
          </span>
        </div>
        <h1 className="mt-4 text-[30px] leading-[1.12] sm:text-[38px]">{mod.title}</h1>
        <p className="mt-2 rule-serif text-[15px]">{mod.tagline}</p>
        <p className="mt-5 max-w-[62ch] text-[14.5px] leading-[1.75] text-ink-soft">{mod.summary}</p>

        <button
          type="button"
          onClick={() => toggle(mod.id)}
          className={done ? "btn btn-ghost btn-sm mt-6" : "btn btn-primary btn-sm mt-6"}
        >
          {done ? <CheckCircle2 size={14} style={{ color: "var(--c-good)" }} /> : <Circle size={14} />}
          {done ? "Marked as read" : "Mark as read"}
        </button>
      </header>

      <article className="mt-8 space-y-8">
        {mod.sections.map((s, i) => (
          <section key={s.heading}>
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[11px] text-ink-mute">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="text-[21px] leading-snug">{s.heading}</h2>
            </div>
            <p className="mt-3 max-w-[68ch] pl-0 text-[14.5px] leading-[1.8] text-ink-soft sm:pl-8">{s.body}</p>
          </section>
        ))}

        <section>
          <h2 className="text-[21px]">Key terminology</h2>
          <dl className="mt-3 divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
            {mod.terms.map((t) => (
              <div key={t.term} className="grid gap-1 px-4 py-3 sm:grid-cols-[180px_1fr] sm:gap-4">
                <dt className="text-[13px] font-medium">{t.term}</dt>
                <dd className="text-[13px] leading-relaxed text-ink-mute">{t.def}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[21px]">Worked example</h2>
            <Chip>{mod.code.lang}</Chip>
          </div>
          <CodeBlock code={mod.code.body} lang={mod.code.lang} title={`${subject.short.toLowerCase()}-m${mod.number}.${mod.code.lang === "yaml" ? "yaml" : "py"}`} />
        </section>

        <section className="rounded-2xl border border-line bg-surface-2/50 p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <Lightbulb size={15} style={{ color: "var(--c-accent)" }} />
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-mute">Checkpoint</p>
          </div>
          <p className="mt-3 flex gap-2 text-[15px] leading-relaxed">
            <Quote size={14} className="mt-1.5 shrink-0 text-ink-mute" />
            {mod.checkpoint}
          </p>
          <button type="button" onClick={() => setRevealed((v) => !v)} className="btn btn-ghost btn-sm mt-4">
            {revealed ? "Hide guidance" : "Show guidance"}
          </button>
          {revealed && (
            <p className="mt-3 text-[13.5px] leading-relaxed text-ink-soft">
              Write your answer in one paragraph before checking. The test of understanding is whether you
              can name the assumption you are relying on — not whether you remember the term.
            </p>
          )}
        </section>
      </article>

      <nav className="mt-10 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
        {prev ? (
          <Link to={`/modules/${prev.id}`} className="card card-hover p-4">
            <p className="flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.15em] text-ink-mute">
              <ArrowLeft size={11} /> Previous
            </p>
            <p className="mt-1.5 text-[13.5px] font-medium">{prev.title}</p>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/modules/${next.id}`} className="card card-hover p-4 sm:text-right">
            <p className="flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.15em] text-ink-mute sm:justify-end">
              Next <ArrowRight size={11} />
            </p>
            <p className="mt-1.5 text-[13.5px] font-medium">{next.title}</p>
          </Link>
        ) : (
          <Link to="/labs" className="card card-hover p-4 sm:text-right">
            <p className="flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.15em] text-ink-mute sm:justify-end">
              Continue <ArrowRight size={11} />
            </p>
            <p className="mt-1.5 text-[13.5px] font-medium">Lab directory</p>
          </Link>
        )}
      </nav>

      <div className="mt-8 flex items-center gap-2 text-[11.5px] text-ink-mute">
        <Check size={12} /> Module {index + 1} of {siblings.length} in {subject.name}
      </div>
    </div>
  );
}
