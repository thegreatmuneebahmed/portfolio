import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, ShieldCheck, Terminal } from "lucide-react";
import { consoleTabs, metricsStrip, person } from "../data/profile";

export function Hero() {
  const [activeTab, setActiveTab] = useState<(typeof consoleTabs)[number]["id"]>("aftershock");
  const [copied, setCopied] = useState(false);

  const current = consoleTabs.find((t) => t.id === activeTab) ?? consoleTabs[0];

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  }

  return (
    <section id="top" className="dot-canvas relative overflow-hidden border-b border-[var(--color-border)] py-16 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.14),transparent_65%)]"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-panel)] px-3.5 py-1.5 font-mono text-[11px] text-[var(--color-emerald-soft)]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {person.role}
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-[1.06] text-[var(--color-fg)] sm:text-5xl lg:text-[3.35rem]">
              Infrastructure that holds up under failure.
            </h1>

            <p className="mt-5 max-w-xl text-base text-[var(--color-muted)] sm:text-lg">
              {person.tagline} BS Computer Science at <strong className="text-[var(--color-fg)]">FAST-NUCES</strong>—shipping
              reproducible AWS/Terraform topologies, isolated Docker stacks, CI security gates, and social-impact security tools.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-emerald)] px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Explore Flagship Systems
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-panel)] px-4 py-3 font-mono text-xs text-[var(--color-fg)] transition-colors hover:border-[var(--color-emerald)]"
              >
                {copied ? <Check className="h-4 w-4 text-[var(--color-emerald)]" /> : <Copy className="h-4 w-4 text-[var(--color-muted)]" />}
                {copied ? "Copied email!" : person.email}
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[var(--color-muted)]">
              <a href={`mailto:${person.email}`} className="inline-flex items-center gap-1.5 hover:text-[var(--color-emerald-soft)]">
                <Mail className="h-3.5 w-3.5" /> Direct Email
              </a>
              <a href={person.github} target="_blank" rel="noreferrer noopener" className="hover:text-[var(--color-fg)]">
                GitHub ↗
              </a>
              <a href={person.linkedin} target="_blank" rel="noreferrer noopener" className="hover:text-[var(--color-fg)]">
                LinkedIn ↗
              </a>
              <span className="text-[var(--color-subtle)]">{person.location}</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[var(--color-border-strong)] bg-[#090d14] text-slate-100 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-800 bg-[#0d131f] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                    <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                    muneeb@prod-verify:~
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                  Interactive Evidence
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 bg-[#0b1019] px-3 py-2.5">
                {consoleTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                      activeTab === tab.id
                        ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40"
                        : "text-slate-400 hover:bg-slate-800/70 hover:text-slate-200"
                    }`}
                  >
                    {tab.title}
                  </button>
                ))}
              </div>

              <div className="space-y-2 p-5 font-mono text-xs leading-relaxed">
                <div className="text-slate-300">
                  <span className="text-emerald-400">$</span> {current.command}
                </div>
                <div className="space-y-1.5 pt-2">
                  {current.lines.map((line, i) => (
                    <div
                      key={i}
                      className={
                        line.kind === "ok"
                          ? "text-emerald-400"
                          : line.kind === "warn"
                            ? "text-amber-300"
                            : line.kind === "err"
                              ? "text-rose-400"
                              : "text-sky-300"
                      }
                    >
                      {line.text}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {metricsStrip.map((m) => (
            <div key={m.label} className="glass-panel rounded-xl p-4">
              <div className="font-[var(--font-display)] text-2xl font-bold text-[var(--color-emerald-soft)] sm:text-3xl">
                {m.value}
              </div>
              <div className="mt-1 font-mono text-[11px] text-[var(--color-muted)]">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
