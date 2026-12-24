import { person } from "../data/profile";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-panel)] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-[var(--color-muted)] sm:flex-row sm:px-6">
        <div>
          © {new Date().getFullYear()} {person.name} · {person.location}
        </div>
        <div className="flex flex-wrap items-center gap-5 font-mono text-[11px]">
          <a href={`mailto:${person.email}`} className="hover:text-[var(--color-emerald-soft)]">
            {person.email}
          </a>
          <a href={person.github} target="_blank" rel="noreferrer noopener" className="hover:text-[var(--color-fg)]">
            GitHub
          </a>
          <a href={person.linkedin} target="_blank" rel="noreferrer noopener" className="hover:text-[var(--color-fg)]">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
