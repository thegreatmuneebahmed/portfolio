import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { person } from "../data/profile";
import { SectionHead } from "./SectionHead";

const CHANNELS = [
  {
    label: "Email",
    detail: "Direct inbox for engineering roles, collaborations, and security reviews",
    href: `mailto:${person.email}`,
    handle: person.email,
    external: false,
  },
  {
    label: "GitHub",
    detail: "Repositories, CI verification runs, and lab work",
    href: person.github,
    handle: "thegreatmuneebahmed",
    external: true,
  },
  {
    label: "LinkedIn",
    detail: "Direct messages and career updates",
    href: person.linkedin,
    handle: "syed-muneeb-ahmed9176",
    external: true,
  },
] as const;

export function Contact() {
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

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (honeypot.trim().length > 0) return;
    const cleanName = name.trim();
    const cleanMsg = message.trim();
    if (!cleanName || !cleanMsg) {
      setStatus("Please include your name and a short message.");
      return;
    }
    const subject = encodeURIComponent(`Portfolio Inquiry from ${cleanName}`);
    const body = encodeURIComponent(
      `Hi Muneeb,\n\n${cleanMsg}\n\nFrom: ${cleanName}${senderEmail.trim() ? ` (${senderEmail.trim()})` : ""}`
    );
    window.location.href = `mailto:${person.email}?subject=${subject}&body=${body}`;
    setStatus("Opened your email client addressed to muneebahmed7class@gmail.com.");
  }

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
          intro="Infrastructure, platform engineering, DevSecOps, or a security problem that needs an honest evaluation — reach me directly at muneebahmed7class@gmail.com."
        />

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={`mailto:${person.email}`} className="btn btn-solid">
            <Mail className="h-4 w-4" aria-hidden="true" />
            {person.email}
          </a>
          <button type="button" onClick={copyEmail} className="btn btn-line">
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                Copied email
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                Copy email
              </>
            )}
          </button>
        </div>

        <div className="mt-12 border-t border-line">
          {CHANNELS.map((channel) => (
            <a
              key={channel.label}
              href={channel.href}
              target={channel.external ? "_blank" : undefined}
              rel={channel.external ? "noreferrer noopener" : undefined}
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

        <form
          onSubmit={handleSubmit}
          className="mt-12 grid gap-4 border border-line bg-surface/60 p-6 sm:grid-cols-2 sm:p-8"
          aria-label="Send a direct email note"
        >
          <div className="sm:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-soft">
              Quick Note — Direct to {person.email}
            </h3>
          </div>
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            aria-hidden="true"
            className="hidden"
            name="company_url"
          />
          <label className="flex flex-col gap-1.5 text-[12px] text-muted">
            Your name
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Doe"
              className="border border-line-strong bg-ink px-3.5 py-2.5 text-[14px] text-paper outline-none focus:border-accent-soft"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-[12px] text-muted">
            Your email (optional)
            <input
              type="email"
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              placeholder="jane@company.com"
              className="border border-line-strong bg-ink px-3.5 py-2.5 text-[14px] text-paper outline-none focus:border-accent-soft"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-[12px] text-muted sm:col-span-2">
            Message
            <textarea
              required
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Role, project scope, or question..."
              className="border border-line-strong bg-ink px-3.5 py-2.5 text-[14px] text-paper outline-none focus:border-accent-soft"
            />
          </label>
          <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
            <button type="submit" className="btn btn-solid">
              Compose email
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
            {status ? <span className="font-mono text-[11px] text-accent-soft">{status}</span> : null}
          </div>
        </form>

        <div className="mt-10 flex flex-wrap items-baseline gap-x-10 gap-y-3 font-mono text-[10.5px] uppercase tracking-[0.12em] text-faint">
          <span>{person.location}</span>
          <span>{person.timezone}</span>
          <span className="text-muted">Direct inbox · {person.email}</span>
        </div>
      </div>
    </section>
  );
}
