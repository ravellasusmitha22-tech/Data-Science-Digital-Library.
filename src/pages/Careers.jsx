import { Link } from "react-router-dom";
import { ArrowRight, Briefcase, CheckCircle2, Circle, Sparkles, TrendingUp } from "lucide-react";
import { careers, hackathons } from "../data/growth.js";
import { useLearner } from "../store/LearnerProvider.jsx";
import { Chip, PageHead, ProgressRing } from "../components/ui.jsx";

export default function Careers() {
  const { targetRole, setTargetRole } = useLearner();
  const selected = careers.find((c) => c.title === targetRole) || careers[0];
  const matched = hackathons.filter((h) => h.roles.includes(selected.title));

  return (
    <div>
      <PageHead
        eyebrow="Direction"
        title="Career paths"
        lead="Five realistic entry points for a Data Science graduate in India. Choose one and the rest of the library starts pointing at it."
      >
        <div className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3">
          <Sparkles size={15} className="text-brand" />
          <div>
            <p className="text-[10px] uppercase tracking-[0.13em] text-ink-mute">Target role</p>
            <p className="text-[13px] font-medium">{targetRole || "not selected"}</p>
          </div>
        </div>
      </PageHead>

      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {careers.map((c) => {
          const active = c.title === selected.title;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setTargetRole(c.title)}
              className={`card p-4 text-left transition ${active ? "ring-1" : "hover:-translate-y-0.5"}`}
              style={active ? { borderColor: "var(--c-brand)", background: "var(--c-brand-soft)" } : undefined}
            >
              <div className="flex items-center justify-between">
                <Briefcase size={15} className={active ? "text-brand-ink" : "text-ink-mute"} />
                {active ? (
                  <CheckCircle2 size={16} className="text-brand-ink" />
                ) : (
                  <Circle size={16} className="text-ink-mute/50" />
                )}
              </div>
              <p className="mt-3 text-[14px] font-medium leading-snug">{c.title}</p>
              <p className="mt-1 text-[11.5px] text-ink-mute">{c.salary}</p>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
        <section className="card p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-mute">Roadmap</p>
              <h2 className="mt-2 text-[24px] leading-tight">{selected.title}</h2>
              <p className="mt-2 max-w-[54ch] text-[13px] leading-relaxed text-ink-soft">{selected.blurb}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.13em] text-ink-mute">demand</p>
                <p className="text-[13px] font-medium" style={{ color: "var(--c-good)" }}>
                  {selected.demand}
                </p>
              </div>
              <ProgressRing value={matched.length ? (matched.length / hackathons.length) * 100 : 0} size={44} stroke={3.5} />
            </div>
          </div>

          <div className="mt-6 space-y-0">
            {selected.roadmap.map((step, i) => (
              <div key={step.step} className="relative flex gap-4 pb-6 last:pb-0">
                {i < selected.roadmap.length - 1 && (
                  <span className="absolute left-[9px] top-5 h-full w-px bg-line" />
                )}
                <span className="relative z-10 mt-0.5 grid h-[19px] w-[19px] shrink-0 place-items-center rounded-full border border-line bg-surface font-mono text-[9px] text-ink-mute">
                  {i + 1}
                </span>
                <div>
                  <p className="text-[13.5px] font-medium">{step.step}</p>
                  <p className="mt-1 max-w-[60ch] text-[12.5px] leading-relaxed text-ink-mute">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-2 border-t border-line pt-4">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-mute">Skills to prove</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {selected.skills.map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </div>
          </div>
        </section>

        <div className="space-y-4">
          <section className="card p-5">
            <p className="flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-mute">
              <TrendingUp size={11} /> Compensation
            </p>
            <p className="mt-2 font-display text-[24px] leading-none">{selected.salary}</p>
            <p className="mt-2 text-[11.5px] leading-relaxed text-ink-mute">
              Indicative entry band for India, 2026. Internships and open-source contributions move you
              within the band faster than another certificate.
            </p>
          </section>

          <section className="card p-5">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-mute">
                Sprints that fit
              </p>
              <Link to="/hackathons" className="text-[11.5px] text-brand-ink hover:underline">
                board
              </Link>
            </div>
            <ul className="mt-3 space-y-2.5">
              {matched.slice(0, 3).map((h) => (
                <li key={h.id} className="text-[12.5px] leading-snug">
                  <span className="block font-medium">{h.title}</span>
                  <span className="text-[11px] text-ink-mute">{h.host}</span>
                </li>
              ))}
              {matched.length === 0 && (
                <li className="text-[12px] text-ink-mute">
                  No sprint on the board targets this role yet.
                </li>
              )}
            </ul>
          </section>

          <Link to="/skilllearn" className="btn btn-primary w-full">
            Open the skill tracks <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
