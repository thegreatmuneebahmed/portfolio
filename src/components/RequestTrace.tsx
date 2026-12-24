import { useState } from "react";
import { ArrowDown, ArrowUpRight, Check, Minus } from "lucide-react";

const scenarios = [
  {
    id: "request",
    label: "Write a note",
    nodes: ["Browser → Nginx", "Notes API", "MongoDB"],
    verdict: "Allowed through the API",
    detail: "The web tier proxies the request to the API. The API validates it and writes to MongoDB over the data network.",
  },
  {
    id: "boundary",
    label: "Check isolation",
    nodes: ["Stats service", "Data network boundary", "MongoDB"],
    verdict: "Direct database access blocked",
    detail: "The stats service and MongoDB share no network. The integration test checks both the working API path and the blocked direct connection.",
  },
  {
    id: "recovery",
    label: "Stop the database",
    nodes: ["Health check", "Readiness check", "MongoDB"],
    verdict: "Liveness stays up · readiness returns 503",
    detail: "A database outage keeps the API process alive but takes it out of readiness. The integration test restores MongoDB and checks recovery.",
  },
] as const;

export function RequestTrace() {
  const [selected, setSelected] = useState<(typeof scenarios)[number]["id"]>("request");
  const scenario = scenarios.find(item => item.id === selected) ?? scenarios[0];
  const normal = selected === "request";

  return (
    <section className="trace-panel" aria-labelledby="trace-title">
      <div className="trace-head">
        <div>
          <p className="eyebrow">CampusNotes · architecture walkthrough</p>
          <h2 id="trace-title" className="mt-2 text-xl font-medium text-paper sm:text-2xl">Trace a request</h2>
        </div>
        <a href="https://github.com/thegreatmuneebahmed/campusnotes" className="link-underline inline-flex items-center gap-1 text-sm text-ice">
          Source <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
      <div className="trace-controls" role="group" aria-label="Request scenarios">
        {scenarios.map(item => (
          <button key={item.id} type="button" aria-pressed={item.id === selected} onClick={() => setSelected(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="trace-result" aria-live="polite">
        <ol key={scenario.id} className="trace-flow" aria-label="Request path">
          {scenario.nodes.map((node, index) => (
            <li key={node} className={index === 2 && !normal ? "trace-node trace-node-muted" : "trace-node"}>
              <span className="trace-step" aria-hidden="true">{index + 1}</span>
              {node}
              {index < scenario.nodes.length - 1 && <ArrowDown className="trace-arrow" size={15} aria-hidden="true" />}
            </li>
          ))}
        </ol>
        <p className="trace-verdict">
          {normal ? <Check size={16} aria-hidden="true" /> : <Minus size={16} aria-hidden="true" />}
          {scenario.verdict}
        </p>
        <p className="prose-body mt-2">{scenario.detail}</p>
      </div>
      <a href="#campusnotes" className="trace-footer link-underline">View the case study and test evidence <ArrowUpRight size={14} aria-hidden="true" /></a>
    </section>
  );
}
