import { GraduationCap, Printer, ShieldCheck } from "lucide-react";
import { profile } from "../data/profile.js";
import { subjects } from "../data/content.js";
import { PageHead } from "../components/ui.jsx";

const rows = [
  ["Roll number", profile.roll],
  ["Programme", profile.program],
  ["Department", "CSE (Data Science)"],
  ["Section", profile.section],
  ["Active subject", profile.activeSubject],
  ["Faculty", profile.faculty],
];

export default function IdCard() {
  return (
    <div>
      <PageHead
        eyebrow="Identity"
        title="Student ID"
        lead="Your library card. Print it or save it as a PDF for lab submissions."
      >
        <button type="button" onClick={() => window.print()} className="btn btn-primary btn-sm no-print">
          <Printer size={14} /> Print / save PDF
        </button>
      </PageHead>

      <div className="grid gap-6 lg:grid-cols-[440px_1fr]">
        <div className="print-card">
          <div className="id-card overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/10">
                  <GraduationCap size={15} />
                </span>
                <div>
                  <p className="font-display text-[13px] leading-tight">{profile.university}</p>
                  <p className="font-mono text-[8px] uppercase tracking-[0.2em] opacity-60">
                    Digital Library Access
                  </p>
                </div>
              </div>
              <span className="font-mono text-[8px] uppercase tracking-[0.18em] opacity-50">2026 / 27</span>
            </div>

            <div className="flex gap-5 px-6 py-6">
              <div className="grid h-[104px] w-[84px] shrink-0 place-items-center rounded-xl border border-white/15 bg-white/5">
                <span className="font-display text-[30px] tracking-tight opacity-90">{profile.initials}</span>
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[8.5px] uppercase tracking-[0.2em] opacity-55">Student</p>
                <p className="mt-1 font-display text-[21px] leading-tight">{profile.name}</p>
                <p className="mt-1 text-[10.5px] leading-relaxed opacity-70">{profile.program}</p>
                <p className="mt-2 font-mono text-[10.5px] tracking-wide opacity-80">{profile.roll}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-white/10 px-6 py-4 text-[10.5px]">
              {rows.slice(2).map(([k, v]) => (
                <div key={k}>
                  <p className="font-mono text-[7.5px] uppercase tracking-[0.16em] opacity-45">{k}</p>
                  <p className="mt-0.5 truncate opacity-90">{v}</p>
                </div>
              ))}
            </div>

            <div className="flex items-end justify-between border-t border-white/10 px-6 py-4">
              <div>
                <div className="barcode h-7 w-32 opacity-70" />
                <p className="mt-1.5 font-mono text-[8px] tracking-[0.18em] opacity-50">{profile.roll}</p>
              </div>
              <div className="text-right">
                <p className="font-mono text-[7.5px] uppercase tracking-[0.16em] opacity-45">Faculty signature</p>
                <p className="mt-2 font-display text-[13px] italic opacity-80">{profile.faculty}</p>
              </div>
            </div>
          </div>
          <p className="mt-3 text-center font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-mute">
            issued by the department · valid while enrolled
          </p>
        </div>

        <div className="space-y-4 no-print">
          <div className="card p-5">
            <div className="flex items-center gap-2">
              <ShieldCheck size={14} style={{ color: "var(--c-good)" }} />
              <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-mute">Card details</p>
            </div>
            <dl className="mt-3 divide-y divide-line">
              {rows.map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 py-2">
                  <dt className="text-[12px] text-ink-mute">{k}</dt>
                  <dd className="text-right text-[12.5px] font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="card p-5">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-mute">Enrolled courses</p>
            <ul className="mt-3 space-y-2">
              {subjects.map((s) => (
                <li key={s.id} className="flex items-center justify-between gap-3 text-[12.5px]">
                  <span>
                    {s.name} <span className="text-ink-mute">· {s.code}</span>
                  </span>
                  <span className="font-mono text-[10.5px] text-ink-mute">{s.labs} labs</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
