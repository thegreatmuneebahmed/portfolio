import { ArrowUpRight } from "lucide-react";
import { person } from "../data/profile";
import { RequestTrace } from "./RequestTrace";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-14 pt-28 sm:pt-32 lg:pb-20 lg:pt-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="grid-field mask-top absolute inset-0 opacity-60" />
        <div className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(47,107,255,0.10),transparent_65%)]" />
      </div>

      <div className="wrap relative">
        <div className="grid items-end gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-accent/70" aria-hidden="true" />
              <span className="eyebrow">Cloud · DevOps · Security</span>
            </div>

            <h1 className="display mt-7">
              <span className="block text-paper">{person.firstLine}</span>
              <span className="mt-1 block font-serif italic tracking-[-0.03em] text-ice">
                {person.secondLine}
              </span>
            </h1>

            <p className="lead mt-8 max-w-xl">{person.intro}</p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#campusnotes" className="btn btn-solid">
                Explore CampusNotes
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#work" className="btn btn-line">
                All projects
              </a>
            </div>

            <div className="mt-11 flex flex-wrap items-center gap-x-7 gap-y-2 border-t border-line pt-5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
              <a
                href={`mailto:${person.email}`}
                className="transition-colors hover:text-paper"
              >
                {person.email}
              </a>
              <a
                href={person.github}
                target="_blank"
                rel="noreferrer noopener"
                className="transition-colors hover:text-paper"
              >
                GitHub ↗
              </a>
              <a
                href={person.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="transition-colors hover:text-paper"
              >
                LinkedIn ↗
              </a>
              <span className="ml-auto text-faint">{person.location} · {person.timezone}</span>
            </div>
          </div>

          <div className="lg:col-span-6" data-reveal>
            <RequestTrace />
          </div>
        </div>
      </div>
    </section>
  );
}
