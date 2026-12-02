import { person } from "../data/profile";

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="wrap grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:items-end">
        <div>
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-[11px] tracking-[0.18em] text-accent-soft">SMA</span>
            <span className="h-3 w-px bg-line-strong" aria-hidden="true" />
            <span className="text-[12.5px] text-muted">{person.name}</span>
          </div>
          <p className="mt-3 max-w-xs text-[11.5px] leading-relaxed text-faint">
            Infrastructure, container systems and applied computer vision.
          </p>
        </div>

        <div className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-faint">
          <p>Set in Inter Tight, Newsreader and IBM Plex Mono</p>
          <p className="mt-1">React · TypeScript · Vite · Tailwind</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.1em] text-faint sm:col-span-2 lg:col-span-1 lg:justify-end lg:gap-8">
          <span>© {new Date().getFullYear()}</span>
          <a href="#top" className="transition-colors hover:text-paper">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
