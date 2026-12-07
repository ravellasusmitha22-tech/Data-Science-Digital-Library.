import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, FlaskConical, Layers } from "lucide-react";
import { labs, modules, subjects } from "../data/content.js";
import { useProgress } from "../hooks/useProgress.js";
import { pct } from "../lib/utils.js";
import { Bar, Chip, PageHead, ProgressRing, Reveal } from "../components/ui.jsx";

export default function Subjects() {
  const { countDone } = useProgress();

  return (
    <div>
      <PageHead
        eyebrow="Course catalogue"
        title="Subjects"
        lead="Two enrolled courses this semester. Each carries five modules of notes and its own lab directory."
      />

      <div className="space-y-5">
        {subjects.map((s, i) => {
          const mods = modules.filter((m) => m.subject === s.id);
          const labList = labs.filter((l) => l.subject === s.id);
          const ids = [...mods.map((m) => m.id), ...labList.map((l) => l.id)];
          const done = countDone(ids);
          const progress = pct(done, ids.length);

          return (
            <Reveal key={s.id} delay={i * 80}>
              <article className="card overflow-hidden">
                <div className="grid gap-0 lg:grid-cols-[1.4fr_0.6fr]">
                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-center gap-2">
                      <Chip tone="brand">{s.code}</Chip>
                      <Chip>{s.semester}</Chip>
                      <Chip>Faculty · {s.faculty}</Chip>
                    </div>

                    <h2 className="mt-5 text-[26px] leading-tight sm:text-[32px]">{s.name}</h2>
                    <p className="mt-1 rule-serif text-[14px]">{s.tagline}</p>
                    <p className="mt-4 max-w-2xl text-[13.5px] leading-relaxed text-ink-soft">{s.blurb}</p>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-xl border border-line bg-surface-2/50 p-4">
                        <p className="flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-mute">
                          <BookOpen size={11} /> Learning outcome
                        </p>
                        <p className="mt-2 text-[12.5px] leading-relaxed text-ink-soft">{s.outcome}</p>
                      </div>
                      <div className="rounded-xl border border-line bg-surface-2/50 p-4">
                        <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-mute">
                          Coverage
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {s.topics.map((t) => (
                            <Chip key={t}>{t}</Chip>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      <Link to={`/subjects/${s.id}`} className="btn btn-primary btn-sm">
                        Open subject <ArrowRight size={14} />
                      </Link>
                      <Link to={`/modules?subject=${s.id}`} className="btn btn-ghost btn-sm">
                        <Layers size={14} /> {s.modules} modules
                      </Link>
                      <Link to={`/labs?subject=${s.id}`} className="btn btn-ghost btn-sm">
                        <FlaskConical size={14} /> {s.labs} labs
                      </Link>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between border-t border-line bg-surface-2/40 p-6 sm:p-8 lg:border-l lg:border-t-0">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-mute">
                        Completion
                      </span>
                      <ProgressRing value={progress} size={48} stroke={4} />
                    </div>

                    <div className="mt-6 space-y-4">
                      <div>
                        <div className="mb-1.5 flex justify-between text-[11.5px] text-ink-mute">
                          <span>Modules</span>
                          <span className="tabular-nums">
                            {countDone(mods.map((m) => m.id))}/{mods.length}
                          </span>
                        </div>
                        <Bar value={pct(countDone(mods.map((m) => m.id)), mods.length)} />
                      </div>
                      <div>
                        <div className="mb-1.5 flex justify-between text-[11.5px] text-ink-mute">
                          <span>Labs</span>
                          <span className="tabular-nums">
                            {countDone(labList.map((l) => l.id))}/{labList.length}
                          </span>
                        </div>
                        <Bar value={pct(countDone(labList.map((l) => l.id)), labList.length)} />
                      </div>
                    </div>

                    <p className="mt-6 text-[11.5px] leading-relaxed text-ink-mute">
                      Progress is stored on this device. Mark a module or lab complete and it updates
                      everywhere.
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
