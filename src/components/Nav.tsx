import { useEffect, useState } from "react";
import { ArrowUpRight, Mail, Menu, Moon, Sun, Terminal, X } from "lucide-react";
import { person } from "../data/profile";

const NAV_ITEMS = [
  { id: "projects", label: "Systems" },
  { id: "architecture", label: "Architecture" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof window === "undefined") return "dark";
    return window.localStorage.getItem("sma-theme") === "light" ? "light" : "dark";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("sma-theme", theme);
  }, [theme]);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-bg)_86%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-panel)] text-[var(--color-emerald)]">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <span className="block font-[var(--font-display)] text-sm font-semibold text-[var(--color-fg)]">
              {person.name}
            </span>
            <span className="hidden items-center gap-1.5 font-mono text-[10px] text-[var(--color-emerald-soft)] sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-emerald)]" />
              OPEN TO ROLES · {person.timezone}
            </span>
          </div>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-sm font-medium text-[var(--color-muted)] transition-colors hover:text-[var(--color-fg)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-panel)] text-[var(--color-muted)] transition-colors hover:border-[var(--color-emerald)] hover:text-[var(--color-fg)]"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={`mailto:${person.email}`}
            className="hidden items-center gap-1.5 rounded-lg bg-[var(--color-emerald)] px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 sm:inline-flex"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            Email Me
          </a>

          <a
            href={person.github}
            target="_blank"
            rel="noreferrer noopener"
            className="hidden items-center gap-1 rounded-lg border border-[var(--color-border-strong)] px-3 py-2 text-xs font-medium text-[var(--color-fg)] transition-colors hover:border-[var(--color-emerald)] lg:inline-flex"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-border-strong)] text-[var(--color-fg)] md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-[var(--color-border)] bg-[var(--color-panel)] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="py-1 text-sm font-medium text-[var(--color-fg)]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={`mailto:${person.email}`}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--color-emerald)] px-4 py-2.5 text-xs font-semibold text-white"
            >
              <Mail className="h-3.5 w-3.5" />
              {person.email}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
