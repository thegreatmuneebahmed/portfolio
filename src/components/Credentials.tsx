import { Award, Cpu, GraduationCap } from "lucide-react";
import { certifications, person, skillGroups } from "../data/profile";

export function Credentials() {
  return (
    <section id="credentials" className="border-b border-[var(--color-border)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[var(--color-emerald-soft)]">
          <Cpu className="h-3.5 w-3.5" /> Capabilities &amp; Credentials
        </span>
        <h2 className="mt-2 text-3xl font-bold text-[var(--color-fg)] sm:text-4xl">
          Technical Stack, Education &amp; Verified Certificates
        </h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <div key={group.title} className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-panel)] p-5">
              <h3 className="text-sm font-semibold text-[var(--color-fg)]">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-muted)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-panel)] p-6 lg:col-span-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--color-cyan)]">
              <GraduationCap className="h-4 w-4" /> Education
            </div>
            <h3 className="mt-3 text-xl font-bold text-[var(--color-fg)]">{person.education.institution}</h3>
            <p className="text-sm font-medium text-[var(--color-muted)]">
              {person.education.degree} · {person.education.period}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {person.education.coursework.map((c) => (
                <span
                  key={c}
                  className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-muted)]"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-panel)] p-6 lg:col-span-7">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--color-emerald-soft)]">
              <Award className="h-4 w-4" /> Verified Course Completions &amp; Certificates
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-3.5"
                >
                  <div className="text-sm font-semibold text-[var(--color-fg)]">{cert.title}</div>
                  <div className="mt-1 text-xs text-[var(--color-muted)]">
                    {cert.issuer} · {cert.issued}
                  </div>
                  <div className="mt-1.5 font-mono text-[10px] text-[var(--color-emerald-soft)]">
                    {cert.credentialId}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
