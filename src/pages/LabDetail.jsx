import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Lightbulb,
  Terminal,
} from "lucide-react";
import { labs, subjectById } from "../data/content.js";
import { useProgress } from "../hooks/useProgress.js";
import CodeWorkbench from "../components/CodeWorkbench.jsx";
import { Chip, Empty } from "../components/ui.jsx";

export default function LabDetail() {
  const { id } = useParams();
  const lab = labs.find((l) => l.id === id);
  const { isDone, toggle } = useProgress();
  const [showExpected, setShowExpected] = useState(false);

  if (!lab) return <Empty title="Lab not found" hint="Open the lab directory to choose an experiment." />;

  const subject = subjectById(lab.subject);
  const siblings = labs.filter((l) => l.subject === lab.subject);
  const index = siblings.findIndex((l) => l.id === lab.id);
  const prev = siblings[index - 1];
  const next = siblings[index + 1];
  const done = isDone(lab.id);
  const isYaml = lab.subject === "cloud-computing";

  return (
    <div>
      <Link to="/labs" className="mb-6 inline-flex items-center gap-1.5 text-[12.5px] text-ink-mute hover:text-ink">
        <ArrowLeft size={14} /> Lab directory
      </Link>

      <header className="mb-7 border-b border-line pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <Chip tone="brand">
            {subject.short} · Lab {String(lab.number).padStart(2, "0")}
          </Chip>
          <Chip>{lab.difficulty}</Chip>
          <Chip>{lab.parts} parts</Chip>
          <Chip>{isYaml ? "YAML" : "Python"}</Chip>
        </div>
        <h1 className="mt-4 max-w-[26ch] text-[28px] leading-[1.14] sm:text-[36px]">{lab.title}</h1>
        <p className="mt-3 max-w-[62ch] text-[14px] leading-relaxed text-ink-soft">{lab.goal}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => toggle(lab.id)}
            className={done ? "btn btn-ghost btn-sm" : "btn btn-primary btn-sm"}
          >
            {done ? <CheckCircle2 size={14} style={{ color: "var(--c-good)" }} /> : <Circle size={14} />}
            {done ? "Marked complete" : "Mark complete"}
          </button>
          <button
            type="button"
            onClick={() => setShowExpected((v) => !v)}
            className="btn btn-ghost btn-sm"
          >
            {showExpected ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            {showExpected ? "Hide expected output" : "Show expected output"}
          </button>
        </div>
      </header>

      <div className="grid gap-6 xl:grid-cols-[0.72fr_1.28fr]">
        <aside className="space-y-4">
          <section className="card p-5">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-mute">Concept</p>
            <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">{lab.concept}</p>
          </section>

          {showExpected && (
            <section className="card-flat overflow-hidden">
              <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
                <Terminal size={13} className="text-ink-mute" />
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-mute">expected output</p>
              </div>
              <pre className="max-h-72 overflow-auto bg-[#0d1420] px-4 py-3 font-mono text-[11.5px] leading-[1.7] text-[#cfe7d9]">
                {lab.output}
              </pre>
            </section>
          )}

          <section className="card p-5">
            <div className="flex items-center gap-1.5">
              <Lightbulb size={14} style={{ color: "var(--c-accent)" }} />
              <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-mute">Watch out</p>
            </div>
            <p className="mt-2 text-[12.5px] leading-relaxed text-ink-soft">{lab.tip}</p>
          </section>

          <section className="rounded-2xl border border-line bg-surface-2/50 p-5">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-mute">
              How to work through it
            </p>
            <ol className="mt-2.5 space-y-2 text-[12.5px] leading-relaxed text-ink-soft">
              <li className="flex gap-2">
                <span className="font-mono text-[10px] text-ink-mute">01</span>
                Read the code once before running it.
              </li>
              <li className="flex gap-2">
                <span className="font-mono text-[10px] text-ink-mute">02</span>
                Predict the output, then compare with the expected panel.
              </li>
              <li className="flex gap-2">
                <span className="font-mono text-[10px] text-ink-mute">03</span>
                Change one variable at a time and explain the difference.
              </li>
            </ol>
          </section>
        </aside>

        <div className="min-w-0">
          <CodeWorkbench
            initialCode={lab.code}
            mode={isYaml ? "yaml" : "python"}
            fileName={isYaml ? `lab${lab.number}.yaml` : `lab${lab.number}.py`}
            eager={false}
            height={isYaml ? 480 : 400}
          />
          <p className="mt-3 text-[11.5px] leading-relaxed text-ink-mute">
            {isYaml
              ? "The validator parses your YAML and prints each object. Break an indentation and it will tell you the exact line."
              : "Python runs in WebAssembly on this device. The first run downloads the runtime (~10 MB); after that it is cached."}
          </p>
        </div>
      </div>

      <nav className="mt-10 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
        {prev ? (
          <Link to={`/labs/${prev.id}`} className="card card-hover p-4">
            <p className="flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.15em] text-ink-mute">
              <ArrowLeft size={11} /> Previous lab
            </p>
            <p className="mt-1.5 text-[13.5px] font-medium">{prev.title}</p>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/labs/${next.id}`} className="card card-hover p-4 sm:text-right">
            <p className="flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.15em] text-ink-mute sm:justify-end">
              Next lab <ArrowRight size={11} />
            </p>
            <p className="mt-1.5 text-[13.5px] font-medium">{next.title}</p>
          </Link>
        ) : (
          <Link to="/skilllearn" className="card card-hover p-4 sm:text-right">
            <p className="flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.15em] text-ink-mute sm:justify-end">
              Next step <ArrowRight size={11} />
            </p>
            <p className="mt-1.5 text-[13.5px] font-medium">Skill tracks</p>
          </Link>
        )}
      </nav>
    </div>
  );
}
