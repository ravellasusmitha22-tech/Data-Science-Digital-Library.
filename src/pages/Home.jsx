import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock,
  FlaskConical,
  Sparkles,
  Terminal,
  Trophy,
} from "lucide-react";
import { profile } from "../data/profile.js";
import { labs, modules, subjects } from "../data/content.js";
import { hackathons } from "../data/growth.js";
import { useProgress } from "../hooks/useProgress.js";
import { useLearner } from "../store/LearnerProvider.jsx";
import { daysUntil, formatDate, pct } from "../lib/utils.js";
import { Bar, Chip, Eyebrow, ProgressRing, Reveal, SectionHead } from "../components/ui.jsx";

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

export default function Home() {
  const { isDone, toggle, countDone } = useProgress();
  const { targetRole } = useLearner();

  const moduleIds = modules.map((m) => m.id);
  const labIds = labs.map((l) => l.id);
  const modulesDone = countDone(moduleIds);
  const labsDone = countDone(labIds);
  const overall = pct(modulesDone + labsDone, moduleIds.length + labIds.length);

  const nextLab = labs.find((l) => !isDone(l.id)) || labs[0];
  const nextModule = modules.find((m) => !isDone(m.id)) || modules[0];
  const upcoming = [...hackathons].sort((a, b) => daysUntil(a.deadline) - daysUntil(b.deadline)).slice(0, 3);
  const activeSubject = subjects.find((s) => s.name === profile.activeSubject) || subjects[1];

  return (
    <div className="space-y-12">
      {/* ————————————— HERO ————————————— */}
      <section className="rise relative overflow-hidden rounded-[26px] border border-line bg-surface">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.55]"
          style={{
            background:
              "radial-gradient(120% 90% at 88% -10%, color-mix(in srgb, var(--c-brand) 18%, transparent), transparent 60%), radial-gradient(70% 70% at 0% 110%, color-mix(in srgb, var(--c-accent) 12%, transparent), transparent 60%)",
          }}
        />
        <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Chip tone="brand">
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {activeSubject.name} · {activeSubject.code}
              </Chip>
              <Chip>{profile.semester || "Semester 3"}</Chip>
            </div>

            <p className="mt-7 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-mute">
              {greeting()}, {profile.firstName}
            </p>
            <h1 className="mt-3 max-w-[19ch] text-[34px] leading-[1.04] tracking-[-0.02em] sm:text-[46px]">
              Your library, <span className="rule-serif">in order.</span>
            </h1>
            <p className="mt-5 max-w-[46ch] text-[14.5px] leading-relaxed text-ink-soft">
              Ten modules of notes, sixteen runnable labs and a workbench that executes Python in your
              browser. Pick up where you stopped — everything here is measured, not estimated.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <Link to={`/modules/${nextModule.id}`} className="btn btn-primary">
                Continue reading <ArrowRight size={15} />
              </Link>
              <Link to="/playground" className="btn btn-ghost">
                <Terminal size={15} /> Open playground
              </Link>
            </div>

            <div className="mt-9 grid grid-cols-3 gap-3 border-t border-line pt-5">
              {[
                { value: `${modulesDone}/${moduleIds.length}`, label: "Modules read" },
                { value: `${labsDone}/${labIds.length}`, label: "Labs done" },
                { value: `${subjects.length}`, label: "Subjects" },
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-display text-[22px] leading-none tabular-nums">{s.value}</p>
                  <p className="mt-1.5 whitespace-nowrap text-[9px] uppercase tracking-[0.08em] text-ink-mute sm:text-[10px] sm:tracking-[0.13em]">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: continue card */}
          <div className="flex flex-col gap-3">
            <div className="card-flat grain relative overflow-hidden p-5">
              <div className="relative">
                <div className="flex items-start justify-between">
                  <Eyebrow>Resume</Eyebrow>
                  <ProgressRing value={overall} size={42} stroke={3.5} />
                </div>
                <p className="mt-4 text-[10.5px] font-medium uppercase tracking-[0.13em] text-ink-mute">
                  Next module
                </p>
                <p className="mt-1 font-display text-[17px] leading-snug">{nextModule.title}</p>
                <Link
                  to={`/modules/${nextModule.id}`}
                  className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-medium text-brand-ink hover:underline"
                >
                  Read now <ArrowUpRight size={13} />
                </Link>
                <div className="divider my-4" />
                <p className="text-[10.5px] font-medium uppercase tracking-[0.13em] text-ink-mute">Next lab</p>
                <p className="mt-1 text-[13px] leading-snug">{nextLab.title}</p>
                <Link
                  to={`/labs/${nextLab.id}`}
                  className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-medium text-brand-ink hover:underline"
                >
                  Open lab <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>

            <div className="card-flat p-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.12em] text-ink-mute">Target role</span>
                <Link to="/careers" className="text-[11.5px] text-brand-ink hover:underline">
                  {targetRole ? "change" : "set"}
                </Link>
              </div>
              <p className="mt-2 font-display text-[15px]">
                {targetRole || "Not selected yet"}
              </p>
              {!targetRole && (
                <p className="mt-1 text-[12px] leading-relaxed text-ink-mute">
                  Choose one to personalise hackathon recommendations.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ————————————— SUBJECTS ————————————— */}
      <section>
        <SectionHead
          eyebrow="Enrolled"
          title="Active subjects"
          lead="Two courses this semester, each with its own module set and lab directory."
          action={
            <Link to="/subjects" className="btn btn-ghost btn-sm">
              All subjects <ArrowRight size={14} />
            </Link>
          }
        />
        <div className="grid gap-4 md:grid-cols-2">
          {subjects.map((s, i) => {
            const ids = [...modules.filter((m) => m.subject === s.id).map((m) => m.id), ...labs.filter((l) => l.subject === s.id).map((l) => l.id)];
            const done = countDone(ids);
            const progress = pct(done, ids.length);
            return (
              <Reveal key={s.id} delay={i * 70}>
                <Link
                  to={`/subjects/${s.id}`}
                  className="card card-hover group flex h-full flex-col p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-mute">
                        {s.code}
                      </span>
                      <h3 className="mt-1.5 text-[21px] leading-tight">{s.name}</h3>
                    </div>
                    <ProgressRing value={progress} size={44} stroke={3.5} />
                  </div>
                  <p className="mt-3 text-[13px] leading-relaxed text-ink-soft">{s.tagline}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {s.topics.slice(0, 3).map((t) => (
                      <Chip key={t}>{t}</Chip>
                    ))}
                  </div>
                  <div className="mt-auto pt-5">
                    <div className="mb-2 flex items-center justify-between text-[11.5px] text-ink-mute">
                      <span>
                        {s.modules} modules · {s.labs} labs
                      </span>
                      <span className="tabular-nums">
                        {done}/{ids.length} done
                      </span>
                    </div>
                    <Bar value={progress} />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ————————————— QUICK ACCESS ————————————— */}
      <section>
        <SectionHead eyebrow="Jump back in" title="The workbench" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              to: "/modules",
              icon: BookOpen,
              title: "Module notes",
              body: "Ten modules with summaries, key terms, worked code and a checkpoint question.",
              meta: `${modulesDone}/${modules.length} read`,
            },
            {
              to: "/labs",
              icon: FlaskConical,
              title: "Lab directory",
              body: "Sixteen experiments with expected output, difficulty and a run button.",
              meta: `${labsDone}/${labs.length} done`,
            },
            {
              to: "/playground",
              icon: Terminal,
              title: "Python playground",
              body: "NumPy, pandas, SciPy, scikit-learn and Matplotlib — compiled to WebAssembly.",
              meta: "Runs locally",
            },
          ].map((c, i) => (
            <Reveal key={c.to} delay={i * 70}>
              <Link to={c.to} className="card card-hover flex h-full flex-col p-5">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-soft text-brand-ink">
                  <c.icon size={17} strokeWidth={1.8} />
                </span>
                <h3 className="mt-4 text-[16px] font-medium tracking-tight">{c.title}</h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-mute">{c.body}</p>
                <p className="mt-auto pt-4 font-mono text-[10.5px] uppercase tracking-[0.13em] text-ink-mute">
                  {c.meta}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ————————————— PROGRESS + DEADLINES ————————————— */}
      <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="card p-6">
          <SectionHead
            eyebrow="Progress"
            title="Module checklist"
            action={
              <Link to="/modules" className="text-[12px] text-brand-ink hover:underline">
                view all
              </Link>
            }
          />
          <ul className="divide-y divide-line">
            {modules.slice(0, 5).map((m) => {
              const done = isDone(m.id);
              return (
                <li key={m.id} className="flex items-start gap-3 py-2.5">
                  <button
                    type="button"
                    onClick={() => toggle(m.id)}
                    aria-label={done ? `Mark ${m.title} unread` : `Mark ${m.title} read`}
                    className="mt-0.5 shrink-0 text-ink-mute transition hover:text-brand"
                  >
                    {done ? <CheckCircle2 size={16} style={{ color: "var(--c-good)" }} /> : <Circle size={16} />}
                  </button>
                  <div className="min-w-0 flex-1">
                    <Link to={`/modules/${m.id}`} className="block truncate text-[13px] hover:underline">
                      {m.title}
                    </Link>
                    <p className="text-[11px] text-ink-mute">
                      {modules.find((x) => x.id === m.id) && m.subject === "data-science" ? "Data Science" : "Cloud Computing"} · Module {m.number}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[10.5px] text-ink-mute">{m.minutes}m</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="card p-6">
          <SectionHead
            eyebrow="Deadlines"
            title="Next sprints"
            action={
              <Link to="/hackathons" className="text-[12px] text-brand-ink hover:underline">
                all
              </Link>
            }
          />
          <ul className="space-y-3">
            {upcoming.map((h) => {
              const d = daysUntil(h.deadline);
              return (
                <li key={h.id} className="rounded-xl border border-line p-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-[13px] font-medium leading-snug">{h.title}</p>
                    <Chip tone={d <= 20 ? "warn" : "neutral"}>
                      <Clock size={11} /> {d}d
                    </Chip>
                  </div>
                  <p className="mt-1 flex items-center gap-1.5 text-[11.5px] text-ink-mute">
                    <CalendarDays size={11} /> {formatDate(h.deadline)} · {h.host}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ————————————— CTA ————————————— */}
      <section className="relative overflow-hidden rounded-[22px] border border-line bg-ink px-7 py-9 text-paper sm:px-10">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(80% 100% at 100% 0%, color-mix(in srgb, var(--c-brand) 55%, transparent), transparent 60%)",
          }}
        />
        <div className="relative flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-lg">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-60">Skill tracks</p>
            <h2 className="mt-3 text-[24px] leading-tight sm:text-[30px]">
              Six roadmaps between here and an offer letter.
            </h2>
            <p className="mt-2 text-[13px] leading-relaxed opacity-70">
              Python, SQL, visual analytics, cloud fundamentals, MLOps and generative AI — each with
              checkpoints you can tick off.
            </p>
          </div>
          <Link to="/skilllearn" className="btn bg-paper text-ink hover:opacity-90">
            Explore tracks <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
