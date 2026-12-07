import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Bookmark, BookmarkCheck, CalendarDays, MapPin, Target, Trophy } from "lucide-react";
import { hackathons } from "../data/growth.js";
import { useLearner } from "../store/LearnerProvider.jsx";
import { daysUntil, formatDate } from "../lib/utils.js";
import { Chip, PageHead } from "../components/ui.jsx";

export default function Hackathons() {
  const { targetRole, savedHackathons, toggleSaved } = useLearner();
  const [onlyMatched, setOnlyMatched] = useState(false);

  const list = useMemo(() => {
    const sorted = [...hackathons].sort((a, b) => daysUntil(a.deadline) - daysUntil(b.deadline));
    return onlyMatched && targetRole ? sorted.filter((h) => h.roles.includes(targetRole)) : sorted;
  }, [onlyMatched, targetRole]);

  return (
    <div>
      <PageHead
        eyebrow="Build season"
        title="Hackathons"
        lead="Sprints worth entering, ordered by deadline. Set a target role and the board marks the ones that actually build your portfolio."
      >
        <div className="flex flex-col items-end gap-2">
          <Chip tone={targetRole ? "brand" : "neutral"}>
            <Target size={11} /> {targetRole || "no target role"}
          </Chip>
          {!targetRole && (
            <Link to="/careers" className="text-[11.5px] text-brand-ink hover:underline">
              choose one →
            </Link>
          )}
        </div>
      </PageHead>

      <div className="mb-5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setOnlyMatched((v) => !v)}
          disabled={!targetRole}
          className={`chip transition ${onlyMatched ? "chip-brand" : ""} ${!targetRole ? "opacity-50" : ""}`}
        >
          <Target size={11} /> matched to my role
        </button>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-mute">
          {list.length} open · {savedHackathons.length} saved
        </span>
      </div>

      <div className="space-y-3.5">
        {list.map((h) => {
          const d = daysUntil(h.deadline);
          const matched = targetRole && h.roles.includes(targetRole);
          const saved = savedHackathons.includes(h.id);
          return (
            <article key={h.id} className={`card p-5 sm:p-6 ${matched ? "ring-1" : ""}`}
              style={matched ? { borderColor: "color-mix(in srgb, var(--c-brand) 45%, var(--c-line))" } : undefined}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-soft text-brand-ink">
                    <Trophy size={16} strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.13em] text-ink-mute">
                      {h.host}
                    </p>
                    <h2 className="text-[18px] leading-snug">{h.title}</h2>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {matched && <Chip tone="brand">matched</Chip>}
                  <Chip tone={d <= 20 ? "warn" : "neutral"}>{d} days left</Chip>
                  <button
                    type="button"
                    onClick={() => toggleSaved(h.id)}
                    className="rounded-lg border border-line p-1.5 text-ink-mute transition hover:text-ink"
                    aria-label={saved ? "Remove from plan" : "Add to plan"}
                  >
                    {saved ? <BookmarkCheck size={15} className="text-brand" /> : <Bookmark size={15} />}
                  </button>
                </div>
              </div>

              <p className="mt-3 max-w-[70ch] text-[13px] leading-relaxed text-ink-soft">{h.note}</p>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[11.5px] text-ink-mute">
                <span className="flex items-center gap-1.5">
                  <CalendarDays size={12} /> {formatDate(h.deadline)}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin size={12} /> {h.mode}
                </span>
                <span className="flex items-center gap-1.5">
                  <Trophy size={12} /> {h.prize}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {h.tags.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
                {h.roles.map((r) => (
                  <Chip key={r} tone={r === targetRole ? "brand" : "neutral"}>
                    {r}
                  </Chip>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      {list.length === 0 && (
        <div className="card-flat px-6 py-14 text-center">
          <p className="font-display text-lg">Nothing matches that role yet</p>
          <p className="mt-1 text-[13px] text-ink-mute">Turn off the role filter to see every open sprint.</p>
        </div>
      )}

      <div className="mt-8 rounded-2xl border border-line bg-surface-2/50 p-5">
        <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-mute">How to pick</p>
        <p className="mt-2 max-w-[80ch] text-[13px] leading-relaxed text-ink-soft">
          Enter one sprint per month that forces a skill you have not shipped yet. A finished submission with
          a clear write-up beats three abandoned repositories — and the write-up is what an interviewer
          actually reads.
        </p>
      </div>
    </div>
  );
}
