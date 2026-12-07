import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen, Github, Linkedin, Mail, MapPin, Terminal } from "lucide-react";
import { profile } from "../data/profile.js";
import { labs, modules, subjects } from "../data/content.js";
import { Chip, PageHead } from "../components/ui.jsx";

const principles = [
  {
    title: "Write down the assumption",
    body: "Every number here carries the condition it was computed under. If a metric has no stated assumption, it is decoration.",
  },
  {
    title: "Reproduce before you trust",
    body: "Labs ship with runnable code and expected output. If the two disagree, the disagreement is the lesson.",
  },
  {
    title: "Build for the person reading at 11 p.m.",
    body: "Notes are organised around questions, not chapters. The shortest path to the answer is the index, not the scroll.",
  },
];

export default function About() {
  const links = [
    { href: profile.links.github, label: "GitHub", icon: Github },
    { href: profile.links.linkedin, label: "LinkedIn", icon: Linkedin },
    { href: profile.links.email ? `mailto:${profile.links.email}` : "", label: "Email", icon: Mail },
  ].filter((l) => l.href);

  return (
    <div className="mx-auto max-w-[900px]">
      <PageHead eyebrow="About" title="The person behind the library" lead={profile.intro} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="card p-6">
          <div className="flex items-center gap-4">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ink font-display text-[19px] text-paper">
              {profile.initials}
            </span>
            <div>
              <p className="font-display text-[19px] leading-tight">{profile.name}</p>
              <p className="mt-0.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-mute">
                {profile.roll}
              </p>
            </div>
          </div>
          <dl className="mt-5 space-y-2.5 text-[12.5px]">
            {[
              ["Programme", profile.program],
              ["Department", profile.department],
              ["Section", profile.section],
              ["Faculty", profile.faculty],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4">
                <dt className="text-ink-mute">{k}</dt>
                <dd className="text-right font-medium">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 flex items-center gap-1.5 border-t border-line pt-3 text-[11.5px] text-ink-mute">
            <MapPin size={11} /> {profile.university}
          </p>
        </div>

        <div className="card p-6">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-mute">Currently focused on</p>
          <ul className="mt-3 space-y-2.5">
            {profile.focus.map((f) => (
              <li key={f} className="flex gap-2.5 text-[12.5px] leading-relaxed text-ink-soft">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand" />
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-5 border-t border-line pt-4">
            {links.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {links.map(({ href, label, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn btn-ghost btn-sm"
                  >
                    <Icon size={13} /> {label}
                  </a>
                ))}
              </div>
            ) : (
              <p className="text-[11.5px] leading-relaxed text-ink-mute">
                GitHub, LinkedIn and email links are not configured yet — add them in the profile data file
                and they appear here and on the home page.
              </p>
            )}
          </div>
        </div>
      </div>

      <section className="mt-10">
        <h2 className="text-[22px]">What this library is</h2>
        <div className="mt-3 space-y-3 text-[14px] leading-[1.8] text-ink-soft">
          <p>
            It began as a replacement for a folder of downloaded PDFs. Two subjects — {subjects[0].name} and{" "}
            {subjects[1].name} — each reduced to what actually needed to be remembered: five modules of
            notes, a terminology table, a worked example and one checkpoint question per module.
          </p>
          <p>
            The lab directory is the other half. {labs.length} experiments, each with the code you would
            type, the output you should expect, and one warning about the mistake people actually make.
            The Python ones run in the browser through WebAssembly; the cloud manifests are parsed by a real
            YAML engine.
          </p>
          <p>
            Nothing here is a substitute for lectures. It is the revision layer: the thing you open the
            night before, when the textbook is too slow and the slides are too thin.
          </p>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-[22px]">How it is put together</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {principles.map((p) => (
            <div key={p.title} className="card-flat p-5">
              <p className="text-[13px] font-medium leading-snug">{p.title}</p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-ink-mute">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 grid gap-3 sm:grid-cols-3">
        <Link to="/modules" className="card card-hover flex items-center gap-3 p-4">
          <BookOpen size={16} className="text-brand" />
          <div>
            <p className="text-[13px] font-medium">{modules.length} modules</p>
            <p className="text-[11.5px] text-ink-mute">notes &amp; terminology</p>
          </div>
          <ArrowUpRight size={14} className="ml-auto text-ink-mute" />
        </Link>
        <Link to="/labs" className="card card-hover flex items-center gap-3 p-4">
          <Terminal size={16} className="text-brand" />
          <div>
            <p className="text-[13px] font-medium">{labs.length} labs</p>
            <p className="text-[11.5px] text-ink-mute">python &amp; yaml</p>
          </div>
          <ArrowUpRight size={14} className="ml-auto text-ink-mute" />
        </Link>
        <Link to="/id-card" className="card card-hover flex items-center gap-3 p-4">
          <span className="font-mono text-[11px] text-brand">ID</span>
          <div>
            <p className="text-[13px] font-medium">Student card</p>
            <p className="text-[11.5px] text-ink-mute">printable</p>
          </div>
          <ArrowUpRight size={14} className="ml-auto text-ink-mute" />
        </Link>
      </section>

      <div className="mt-10 flex flex-wrap gap-1.5 border-t border-line pt-6">
        <Chip>React</Chip>
        <Chip>Vite</Chip>
        <Chip>Tailwind CSS</Chip>
        <Chip>Pyodide</Chip>
        <Chip>Hash routing</Chip>
        <Chip>No backend</Chip>
      </div>
    </div>
  );
}
