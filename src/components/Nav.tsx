import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { person } from "../data/profile";
import { useActiveSection } from "../lib/hooks";

const SECTIONS = [
  { id: "about", label: "About", index: "01" },
  { id: "expertise", label: "Expertise", index: "02" },
  { id: "work", label: "Work", index: "03" },
  { id: "approach", label: "Approach", index: "04" },
  { id: "contact", label: "Contact", index: "05" },
] as const;

const SECTION_IDS = SECTIONS.map((section) => section.id);

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof window === "undefined") return "dark";
    return window.localStorage.getItem("sma-theme") === "light" ? "light" : "dark";
  });
  const active = useActiveSection(SECTION_IDS);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("sma-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled ? "border-b border-line bg-ink/92 backdrop-blur-md" : "border-b border-transparent"
        }`}
      >
        <div className="wrap flex h-16 items-center justify-between gap-6 md:h-[72px]">
          <a href="#top" className="group flex items-baseline gap-3" aria-label="Syed Muneeb Ahmed — back to top">
            <span className="font-mono text-[11px] tracking-[0.18em] text-accent-soft">SMA</span>
            <span className="hidden h-3 w-px bg-line-strong sm:block" aria-hidden="true" />
            <span className="hidden text-[12.5px] tracking-[-0.01em] text-muted transition-colors group-hover:text-paper sm:block">
              {person.name}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            {SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={active === section.id ? "true" : undefined}
                className={`group relative flex items-baseline gap-1.5 py-2 text-[12.5px] transition-colors ${
                  active === section.id ? "text-paper" : "text-muted hover:text-paper"
                }`}
              >
                <span className="font-mono text-[9px] text-faint">{section.index}</span>
                {section.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-px h-px origin-left bg-accent-soft transition-transform duration-300 ${
                    active === section.id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              title={theme === "dark" ? "Light mode" : "Dark mode"}
              className="inline-flex h-8 w-8 items-center justify-center border border-line-strong text-muted transition-colors hover:border-accent-soft hover:text-paper"
            >
              {theme === "dark" ? (
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
            <a
              href={`mailto:${person.email}`}
              className="hidden items-center gap-1.5 px-2 text-[12.5px] text-muted transition-colors hover:text-paper lg:inline-flex"
            >
              Email
            </a>
            <a
              href={person.github}
              target="_blank"
              rel="noreferrer noopener"
              className="hidden items-center gap-1.5 text-[12.5px] text-muted transition-colors hover:text-paper sm:inline-flex"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="ml-2 inline-flex h-9 w-9 items-center justify-center border border-line-strong text-paper md:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div className="fixed inset-0 z-[70] bg-ink md:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="wrap flex h-16 items-center justify-between">
            <span className="font-mono text-[11px] tracking-[0.18em] text-accent-soft">SMA</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-9 w-9 items-center justify-center border border-line-strong text-paper"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="wrap mt-6 flex flex-col">
            {SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between border-b border-line py-5"
              >
                <span className="text-[1.6rem] tracking-[-0.03em] text-paper">{section.label}</span>
                <span className="font-mono text-[10px] text-faint">{section.index}</span>
              </a>
            ))}
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[10.5px] tracking-[0.08em] text-muted">
              <a href={person.github} target="_blank" rel="noreferrer noopener">
                GITHUB ↗
              </a>
              <a href={person.linkedin} target="_blank" rel="noreferrer noopener">
                LINKEDIN ↗
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </>
  );
}
