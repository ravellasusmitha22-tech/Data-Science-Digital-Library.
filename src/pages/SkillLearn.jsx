import { CheckCircle2, Circle, Flame, Sparkles, Target } from "lucide-react";
import { challenges, skillTracks } from "../data/growth.js";
import { useProgress } from "../hooks/useProgress.js";
import { pct } from "../lib/utils.js";
import { Bar, Chip, PageHead, ProgressRing, Reveal, SectionHead } from "../components/ui.jsx";

export default function SkillLearn() {
  const { isDone, toggle, countDone } = useProgress();

  const allCheckpoints = skillTracks.flatMap((t) => t.checkpoints.map((_, i) => `sk-${t.id}-${i}`));
  const mastery = pct(countDone(allCheckpoints), allCheckpoints.length);
  const challengeIds = challenges.map((c) => `ch-${c.id}`);
  const solved = countDone(challengeIds);

  return (
    <div>
      <PageHead
        eyebrow="SkillLearn"
        title="Skill tracks"
        lead="Six stacks that carry the degree into a job. Tick a checkpoint only when you can do it unaided — the mastery figure is meant to be uncomfortable."
      >
        <div className="flex items-center gap-4">
          <ProgressRing value={mastery} size={58} stroke={4.5} />
          <div className="text-[12px] leading-relaxed text-ink-mute">
            <p className="font-medium text-ink">{mastery}% overall mastery</p>
            <p>{countDone(allCheckpoints)} of {allCheckpoints.length} checkpoints</p>
          </div>
        </div>
      </PageHead>

      <div className="mb-9 grid gap-3 sm:grid-cols-3">
        {[
          { icon: Flame, label: "Sprint streak", value: "1 day", note: "tick one checkpoint daily" },
          { icon: Target, label: "Challenges solved", value: `${solved} / ${challenges.length}`, note: "Python · SQL · Cloud" },
          { icon: Sparkles, label: "Tracks started", value: `${skillTracks.filter((t) => t.checkpoints.some((_, i) => isDone(`sk-${t.id}-${i}`))).length} / ${skillTracks.length}`, note: "at least one checkpoint" },
        ].map((s) => (
          <div key={s.label} className="card-flat p-4">
            <s.icon size={15} className="text-brand" />
            <p className="mt-2.5 font-display text-[20px] leading-none">{s.value}</p>
            <p className="mt-1 text-[10.5px] uppercase tracking-[0.13em] text-ink-mute">{s.label}</p>
            <p className="mt-1 text-[11.5px] text-ink-mute">{s.note}</p>
          </div>
        ))}
      </div>

      <section className="mb-10">
        <SectionHead eyebrow="Daily practice" title="Challenges" lead="Short, specific tasks. Solve one, tick it, move on." />
        <div className="grid gap-3 md:grid-cols-2">
          {challenges.map((c, i) => {
            const done = isDone(`ch-${c.id}`);
            return (
              <Reveal key={c.id} delay={i * 50}>
                <div className="card flex gap-3 p-4">
                  <button
                    type="button"
                    onClick={() => toggle(`ch-${c.id}`)}
                    className="mt-0.5 shrink-0 text-ink-mute hover:text-brand"
                    aria-label={done ? "Mark unsolved" : "Mark solved"}
                  >
                    {done ? <CheckCircle2 size={18} style={{ color: "var(--c-good)" }} /> : <Circle size={18} />}
                  </button>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Chip>{c.label}</Chip>
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink-mute">
                        {c.level}
                      </span>
                    </div>
                    <p className={`mt-2 text-[13.5px] font-medium leading-snug ${done ? "line-through opacity-60" : ""}`}>
                      {c.title}
                    </p>
                    <p className="mt-1 text-[12px] leading-relaxed text-ink-mute">{c.detail}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section>
        <SectionHead eyebrow="Roadmaps" title="Tracks" lead="Each checkpoint is a demonstrable capability, not a tutorial watched." />
        <div className="grid gap-4 md:grid-cols-2">
          {skillTracks.map((t, i) => {
            const ids = t.checkpoints.map((_, idx) => `sk-${t.id}-${idx}`);
            const progress = pct(countDone(ids), ids.length);
            return (
              <Reveal key={t.id} delay={i * 60}>
                <article className="card p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-[17px]">{t.name}</h3>
                        <Chip>{t.level}</Chip>
                      </div>
                      <p className="mt-1.5 text-[12px] leading-relaxed text-ink-mute">{t.blurb}</p>
                    </div>
                    <ProgressRing value={progress} size={42} stroke={3.5} />
                  </div>

                  <div className="mt-4">
                    <Bar value={progress} />
                  </div>

                  <ul className="mt-4 space-y-1.5">
                    {t.checkpoints.map((c, idx) => {
                      const id = `sk-${t.id}-${idx}`;
                      const done = isDone(id);
                      return (
                        <li key={id} className="flex items-start gap-2">
                          <button
                            type="button"
                            onClick={() => toggle(id)}
                            className="mt-0.5 shrink-0 text-ink-mute hover:text-brand"
                            aria-label={done ? "Uncheck" : "Check"}
                          >
                            {done ? <CheckCircle2 size={14} style={{ color: "var(--c-good)" }} /> : <Circle size={14} />}
                          </button>
                          <span className={`text-[12.5px] leading-relaxed ${done ? "text-ink-mute line-through" : "text-ink-soft"}`}>
                            {c}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-5">
        <p className="text-[12px] text-ink-mute">
          Mastery is stored on this device only. Clearing site data resets every tick.
        </p>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-mute">
          {mastery}% complete
        </span>
      </div>
    </div>
  );
}
