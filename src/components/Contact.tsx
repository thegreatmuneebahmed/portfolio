import { ArrowUpRight } from "lucide-react";
import { person } from "../data/profile";
import { SectionHead } from "./SectionHead";

const CHANNELS = [
  {
    label: "GitHub",
    detail: "Repositories, commit history and lab work",
    href: person.github,
    handle: "thegreatmuneebahmed",
  },
  {
    label: "LinkedIn",
    detail: "The fastest route for a direct conversation",
    href: person.linkedin,
    handle: "syed-muneeb-ahmed9176",
  },
] as const;

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-line py-24 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="grid-field absolute inset-0 opacity-40" />
        <div className="absolute -bottom-52 left-1/3 h-[420px] w-[620px] rounded-full bg-[radial-gradient(ellipse,rgba(47,107,255,0.09),transparent_65%)]" />
      </div>

      <div className="wrap relative">
        <SectionHead
          index="05"
          label="Contact"
          title="If you are building systems that have to hold up, I would like to hear about it."
          intro="Infrastructure, platform engineering, security review, or a research problem that needs an honest evaluation — a short note is enough to start."
        />

        <div className="mt-14 border-t border-line">
          {CHANNELS.map((channel) => (
            <a
              key={channel.label}
              href={channel.href}
              target="_blank"
              rel="noreferrer noopener"
              className="group flex flex-wrap items-center justify-between gap-4 border-b border-line py-6 transition-colors hover:bg-surface/50 sm:py-7"
            >
              <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
                <span className="min-w-[6.5rem] text-[1.35rem] font-medium tracking-[-0.03em] text-paper">
                  {channel.label}
                </span>
                <span className="text-[13px] text-muted">{channel.detail}</span>
              </div>
              <div className="flex items-center gap-5">
                <span className="hidden font-mono text-[10.5px] tracking-[0.08em] text-faint sm:inline">
                  {channel.handle}
                </span>
                <span className="inline-flex h-9 w-9 items-center justify-center border border-line-strong transition-colors group-hover:border-accent-soft">
                  <ArrowUpRight
                    className="h-4 w-4 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-paper"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-baseline gap-x-10 gap-y-3 font-mono text-[10.5px] uppercase tracking-[0.12em] text-faint">
          <span>{person.location}</span>
          <span>{person.timezone}</span>
          <span className="text-muted">No contact form — these go to a person</span>
        </div>
      </div>
    </section>
  );
}
