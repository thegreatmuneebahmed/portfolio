import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import { person } from "../data/profile";

export function ContactHub() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (honeypot.trim()) return;
    if (!name.trim() || !message.trim()) {
      setStatus("Please enter your name and message.");
      return;
    }
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Hi Syed Muneeb,\n\n${message.trim()}\n\nFrom: ${name.trim()}${senderEmail.trim() ? ` (${senderEmail.trim()})` : ""}`
    );
    window.location.href = `mailto:${person.email}?subject=${subject}&body=${body}`;
    setStatus(`Ready to send to ${person.email} in your email client.`);
  }

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[var(--color-emerald-soft)]">
              <Mail className="h-3.5 w-3.5" /> Direct Contact
            </span>
            <h2 className="mt-2 text-3xl font-bold text-[var(--color-fg)] sm:text-4xl">
              Let&apos;s build reliable systems together.
            </h2>
            <p className="mt-3 text-sm text-[var(--color-muted)]">
              Open to Junior DevOps, Cloud Security, DevSecOps, and Cloud Engineering roles (Islamabad / Remote). Reach me directly via email—no middlemen.
            </p>

            <div className="mt-6 space-y-3">
              <div className="rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-panel)] p-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-subtle)]">
                  Direct Email
                </div>
                <a
                  href={`mailto:${person.email}`}
                  className="mt-1 block font-mono text-sm font-semibold text-[var(--color-emerald-soft)] hover:underline"
                >
                  {person.email}
                </a>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={`mailto:${person.email}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-emerald)] px-3.5 py-2 text-xs font-semibold text-white"
                  >
                    <Mail className="h-3.5 w-3.5" /> Open Mail
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg)] px-3.5 py-2 font-mono text-xs text-[var(--color-fg)]"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-[var(--color-emerald)]" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={person.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="glow-card flex items-center justify-between rounded-xl p-4 text-sm font-semibold text-[var(--color-fg)]"
                >
                  GitHub <ArrowUpRight className="h-4 w-4 text-[var(--color-muted)]" />
                </a>
                <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="glow-card flex items-center justify-between rounded-xl p-4 text-sm font-semibold text-[var(--color-fg)]"
                >
                  LinkedIn <ArrowUpRight className="h-4 w-4 text-[var(--color-muted)]" />
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-panel)] p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="text-lg font-bold text-[var(--color-fg)]">Send a Quick Note</h3>
            <p className="mt-1 text-xs text-[var(--color-muted)]">
              Pre-fills an email directly to <span className="font-mono text-[var(--color-fg)]">{person.email}</span>.
            </p>

            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              name="website"
            />

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-xs font-medium text-[var(--color-muted)]">
                Your Name
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-fg)] outline-none focus:border-[var(--color-emerald)]"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs font-medium text-[var(--color-muted)]">
                Your Email (optional)
                <input
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-fg)] outline-none focus:border-[var(--color-emerald)]"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs font-medium text-[var(--color-muted)] sm:col-span-2">
                Message
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, architecture challenge, or collaboration..."
                  className="rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-fg)] outline-none focus:border-[var(--color-emerald)]"
                />
              </label>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-emerald)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <Send className="h-4 w-4" /> Compose Direct Email
              </button>
              {status ? <span className="font-mono text-xs text-[var(--color-emerald-soft)]">{status}</span> : null}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
