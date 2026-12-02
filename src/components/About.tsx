import { facts } from "../data/profile";
import { SectionHead } from "./SectionHead";

export function About() {
  return (
    <section id="about" className="border-t border-line py-20 sm:py-24">
      <div className="wrap">
        <SectionHead
          index="01"
          label="About"
          title="Infrastructure is a set of boundaries someone chose."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 lg:col-start-4">
            <div className="max-w-2xl space-y-5 text-[0.975rem] leading-[1.8] text-muted">
              <p>
                My work sits where infrastructure meets the systems running on it: cloud networks with
                explicit trust boundaries, containers organised by tier rather than convenience, and
                vision models whose outputs can be inspected instead of trusted.
              </p>
              <p>
                I studied computer science at FAST-NUCES, where the final-year project measured
                rooftop solar adoption across Hayatabad, Peshawar from five annual satellite
                snapshots — 1,275 annotated patches, three segmentation architectures, and a Flask and
                React interface for comparing a tile with its predicted mask. That project taught me
                more about evaluation discipline than any benchmark did.
              </p>
              <p>
                Since then the focus has stayed on the platform side: Terraform-defined AWS networks,
                Docker and Kubernetes isolation, and the unglamorous verification work that decides
                whether a system behaves the way its diagram claims.
              </p>
            </div>

            <p className="mt-9 max-w-2xl border-l border-accent/50 pl-5 font-serif text-[1.35rem] italic leading-[1.45] text-ice">
              Most of the difficulty is not in starting services. It is in deciding what is allowed to
              talk to them, and proving that the decision holds.
            </p>
          </div>
        </div>

        <dl className="mt-14 grid gap-px border-y border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="bg-ink px-5 py-5">
              <dt className="label-cell">{fact.label}</dt>
              <dd className="mt-2.5 text-[12.5px] leading-relaxed text-muted">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
