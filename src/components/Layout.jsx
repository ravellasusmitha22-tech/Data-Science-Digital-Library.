import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  BookOpen,
  BrainCircuit,
  Compass,
  FlaskConical,
  GraduationCap,
  Home,
  IdCard,
  Layers,
  Menu,
  Moon,
  Sparkles,
  Sun,
  Terminal,
  Trophy,
  UserRound,
  X,
} from "lucide-react";
import { useTheme } from "../theme/ThemeProvider.jsx";
import { useProgress } from "../hooks/useProgress.js";
import { profile } from "../data/profile.js";
import { labs, modules } from "../data/content.js";
import { cx, pct } from "../lib/utils.js";
import { ProgressRing } from "./ui.jsx";

const NAV = [
  {
    label: "Library",
    items: [
      { to: "/", label: "Home", icon: Home, end: true },
      { to: "/subjects", label: "Subjects", icon: BookOpen },
      { to: "/modules", label: "Module notes", icon: Layers },
      { to: "/labs", label: "Lab directory", icon: FlaskConical },
    ],
  },
  {
    label: "Workbench",
    items: [{ to: "/playground", label: "Python playground", icon: Terminal }],
  },
  {
    label: "Growth",
    items: [
      { to: "/hackathons", label: "Hackathons", icon: Trophy },
      { to: "/skilllearn", label: "Skill tracks", icon: Sparkles },
      { to: "/careers", label: "Career paths", icon: Compass },
    ],
  },
  {
    label: "Me",
    items: [
      { to: "/id-card", label: "Student ID", icon: IdCard },
      { to: "/about", label: "About", icon: UserRound },
    ],
  },
];

function SidebarContent({ onNavigate }) {
  const { theme, toggle } = useTheme();
  const { state } = useProgress();
  const allIds = [...modules.map((m) => m.id), ...labs.map((l) => l.id)];
  const done = allIds.filter((id) => state[id]).length;
  const overall = pct(done, allIds.length);

  return (
    <div className="flex h-full flex-col">
      <Link to="/" onClick={onNavigate} className="group flex items-center gap-3 px-5 pb-5 pt-6">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-paper">
          <GraduationCap size={19} strokeWidth={1.7} />
        </span>
        <span className="leading-tight">
          <span className="block font-display text-[16px] tracking-tight">Digital Library</span>
          <span className="block font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-mute">
            {profile.university.replace("University", "Univ.")}
          </span>
        </span>
      </Link>

      <div className="divider mx-4" />

      <nav className="scroll-thin flex-1 overflow-y-auto px-3 py-4">
        {NAV.map((group) => (
          <div key={group.label} className="mb-4">
            <p className="px-3 pb-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-ink-mute">
              {group.label}
            </p>
            <div className="space-y-0.5">
              {group.items.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  onClick={onNavigate}
                  className={({ isActive }) => cx("nav-link", isActive && "active")}
                >
                  <Icon size={16} strokeWidth={1.7} />
                  <span>{label}</span>
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-line px-4 py-4">
        <div className="mb-4 flex items-center gap-3">
          <ProgressRing value={overall} size={40} stroke={3.5} />
          <div className="min-w-0">
            <p className="truncate text-[12.5px] font-medium">{profile.name}</p>
            <p className="font-mono text-[10px] text-ink-mute">{profile.roll}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={toggle}
          className="flex w-full items-center justify-between rounded-lg border border-line px-3 py-2 text-[12px] text-ink-soft transition hover:bg-surface-2"
        >
          <span className="flex items-center gap-2">
            {theme === "dark" ? <Moon size={14} /> : <Sun size={14} />}
            {theme === "dark" ? "Dark appearance" : "Light appearance"}
          </span>
          <span className="font-mono text-[9.5px] uppercase tracking-wider text-ink-mute">toggle</span>
        </button>
      </div>
    </div>
  );
}

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
      >
        Skip to content
      </a>

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[268px] border-r border-line bg-surface lg:block">
        <SidebarContent />
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-paper/90 px-4 py-3 backdrop-blur-md lg:hidden">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink text-paper">
            <GraduationCap size={16} strokeWidth={1.8} />
          </span>
          <span className="font-display text-[15px]">Digital Library</span>
        </Link>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="grid h-9 w-9 place-items-center rounded-lg border border-line"
          aria-label="Open navigation"
        >
          <Menu size={17} />
        </button>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-[290px] border-r border-line bg-surface shadow-2xl">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-3 top-4 grid h-8 w-8 place-items-center rounded-lg border border-line"
              aria-label="Close navigation"
            >
              <X size={16} />
            </button>
            <SidebarContent onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}

      <div className="lg:pl-[268px]">
        <main id="main" className="mx-auto w-full max-w-[1120px] px-5 py-8 sm:px-8 lg:py-11">
          {children}
          <footer className="mt-16 border-t border-line pt-6 pb-4">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-display text-[15px]">{profile.university}</p>
                <p className="mt-1 text-[12px] text-ink-mute">
                  Department of {profile.department} · Digital Library Platform
                </p>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-mute">
                Built by {profile.name} · {profile.roll}
              </p>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
