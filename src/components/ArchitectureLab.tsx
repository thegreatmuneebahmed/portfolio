import { useState } from "react";
import { Activity, ShieldAlert, ShieldCheck, Server } from "lucide-react";

const SCENARIOS = [
  {
    id: "write",
    label: "1. Authorized Write",
    status: "200 OK · Persisted",
    tone: "ok",
    hops: [
      { node: "Public Edge (Nginx)", net: "edge_net", state: "Allowed :8080" },
      { node: "Notes API (Node.js)", net: "app_net", state: "Validated input" },
      { node: "MongoDB (Private)", net: "data_net", state: "Stored on volume" },
    ],
    explanation:
      "Requests traverse Nginx -> API -> MongoDB across separate Docker bridge networks. Only the API holds credentials and routes into data_net.",
  },
  {
    id: "blocked",
    label: "2. Edge -> DB Probe",
    status: "BLOCKED · Zero Exposure",
    tone: "warn",
    hops: [
      { node: "Public Edge (Nginx)", net: "edge_net", state: "TCP probe :27017" },
      { node: "Network Boundary", net: "isolated", state: "No route to data_net" },
      { node: "MongoDB (Private)", net: "data_net", state: "Unreachable (0 host ports)" },
    ],
    explanation:
      "Even if a public-facing container is compromised, MongoDB is unreachable from edge_net and publishes zero ports to the host.",
  },
  {
    id: "outage",
    label: "3. DB Outage & Recovery",
    status: "503 -> 200 · Self-Healed",
    tone: "info",
    hops: [
      { node: "MongoDB Stopped", net: "data_net", state: "Simulated failure" },
      { node: "API /ready Probe", net: "app_net", state: "Returns 503 (stays alive)" },
      { node: "MongoDB Restarted", net: "data_net", state: "200 OK + data intact" },
    ],
    explanation:
      "Verified in GitHub Actions CI: stopping MongoDB flips readiness to 503 without crashing the API, and restarting restores persisted records cleanly.",
  },
] as const;

export function ArchitectureLab() {
  const [scenarioId, setScenarioId] = useState<(typeof SCENARIOS)[number]["id"]>("write");
  const active = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];

  return (
    <section id="architecture" className="border-b border-[var(--color-border)] bg-[var(--color-panel-2)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[var(--color-cyan)]">
          <Activity className="h-3.5 w-3.5" /> Interactive Systems Proof
        </span>
        <h2 className="mt-2 text-3xl font-bold text-[var(--color-fg)] sm:text-4xl">
          Trace a Request Across Isolated Tiers
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--color-muted)]">
          Interactive walkthrough of the verified <strong className="text-[var(--color-fg)]">CampusNotes v1.0</strong> network-isolation and outage-recovery scenarios executed in GitHub Actions.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => setScenarioId(sc.id)}
              className={`rounded-xl px-4 py-2 font-mono text-xs transition-colors ${
                scenarioId === sc.id
                  ? "bg-[var(--color-emerald)] font-semibold text-white"
                  : "border border-[var(--color-border-strong)] bg-[var(--color-panel)] text-[var(--color-muted)] hover:text-[var(--color-fg)]"
              }`}
            >
              {sc.label}
            </button>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-panel)] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] pb-4">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--color-fg)]">
              {active.tone === "warn" ? (
                <ShieldAlert className="h-4 w-4 text-[var(--color-amber)]" />
              ) : (
                <ShieldCheck className="h-4 w-4 text-[var(--color-emerald)]" />
              )}
              Scenario: {active.label}
            </div>
            <span className="rounded-full border border-[var(--color-border-strong)] bg-[var(--color-bg)] px-3 py-1 font-mono text-[11px] text-[var(--color-emerald-soft)]">
              {active.status}
            </span>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {active.hops.map((hop, idx) => (
              <div
                key={hop.node}
                className="relative rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4"
              >
                <div className="flex items-center justify-between font-mono text-[10px] text-[var(--color-subtle)]">
                  <span>STEP 0{idx + 1}</span>
                  <span className="text-[var(--color-cyan)]">{hop.net}</span>
                </div>
                <div className="mt-2 flex items-center gap-2 font-semibold text-[var(--color-fg)]">
                  <Server className="h-4 w-4 text-[var(--color-emerald)]" />
                  {hop.node}
                </div>
                <div className="mt-2 font-mono text-xs text-[var(--color-muted)]">{hop.state}</div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm text-[var(--color-muted)]">{active.explanation}</p>
        </div>
      </div>
    </section>
  );
}
