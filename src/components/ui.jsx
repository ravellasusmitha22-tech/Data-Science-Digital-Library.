import { useReveal } from "../hooks/useReveal.js";
import { cx } from "../lib/utils.js";

export function ProgressRing({ value = 0, size = 46, stroke = 4, tone = "var(--c-brand)" }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (Math.min(100, Math.max(0, value)) / 100) * c;
  return (
    <span className="relative inline-flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--c-line)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={tone}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.6s ease" }}
        />
      </svg>
      <span className="absolute font-mono text-[10.5px] font-medium tabular-nums">{Math.round(value)}%</span>
    </span>
  );
}

export function Bar({ value = 0, className = "" }) {
  return (
    <div className={cx("progress", className)} role="progressbar" aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100}>
      <span style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
}

export function Chip({ children, tone = "neutral", className = "" }) {
  const tones = {
    neutral: "",
    brand: "chip-brand",
    good: "",
    warn: "",
  };
  const style =
    tone === "good"
      ? { background: "color-mix(in srgb, var(--c-good) 14%, transparent)", color: "var(--c-good)", borderColor: "transparent" }
      : tone === "warn"
      ? { background: "color-mix(in srgb, var(--c-accent) 16%, transparent)", color: "var(--c-accent)", borderColor: "transparent" }
      : undefined;
  return (
    <span className={cx("chip", tones[tone], className)} style={{ ...style }}>
      {children}
    </span>
  );
}

export function Eyebrow({ children, className = "" }) {
  return <p className={cx("eyebrow", className)}>{children}</p>;
}

export function PageHead({ eyebrow, title, lead, children }) {
  return (
    <header className="mb-8 border-b border-line pb-7">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <div className="mt-3 flex flex-wrap items-end justify-between gap-5">
        <div className="max-w-2xl">
          <h1 className="text-[30px] leading-[1.1] sm:text-[40px]">{title}</h1>
          {lead && <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-ink-soft">{lead}</p>}
        </div>
        {children}
      </div>
    </header>
  );
}

export function SectionHead({ eyebrow, title, lead, action, className = "" }) {
  return (
    <div className={cx("mb-5 flex flex-wrap items-end justify-between gap-4", className)}>
      <div>
        {eyebrow && <Eyebrow className="mb-2">{eyebrow}</Eyebrow>}
        <h2 className="text-[22px] leading-tight sm:text-[26px]">{title}</h2>
        {lead && <p className="mt-1.5 max-w-xl text-[13px] leading-relaxed text-ink-mute">{lead}</p>}
      </div>
      {action}
    </div>
  );
}

export function Stat({ value, label, note, tone }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-display text-[26px] leading-none tracking-tight" style={tone ? { color: tone } : undefined}>
        {value}
      </span>
      <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-mute">{label}</span>
      {note && <span className="text-[12px] text-ink-mute">{note}</span>}
    </div>
  );
}

export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }) {
  const [ref, shown] = useReveal();
  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "none" : "translateY(14px)",
        transition: `opacity 0.6s cubic-bezier(.22,.8,.3,1) ${delay}ms, transform 0.6s cubic-bezier(.22,.8,.3,1) ${delay}ms`,
      }}
    >
      {children}
    </Tag>
  );
}

export function Empty({ title, hint }) {
  return (
    <div className="card-flat px-6 py-12 text-center">
      <p className="font-display text-lg">{title}</p>
      {hint && <p className="mt-1 text-[13px] text-ink-mute">{hint}</p>}
    </div>
  );
}

export function Dot({ on }) {
  return (
    <span
      className="inline-block h-1.5 w-1.5 rounded-full"
      style={{ background: on ? "var(--c-good)" : "var(--c-line)" }}
    />
  );
}
