import { facts } from "../data/profile";
import { SectionHead } from "./SectionHead";

export function About() {
  return (
    <section id="about" className="border-t border-line py-20 sm:py-24">
      <div className="wrap">
        <SectionHead
          index="01"
          label="About"
          title="Cloud, DevOps and security"
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 lg:col-start-4">
            <div className="max-w-2xl space-y-5 text-[0.975rem] leading-[1.8] text-muted">
              <p>
                I’m based in Islamabad and open to junior cloud, DevOps and security roles. I build
                with Terraform, Docker and GitHub Actions, then test the behavior I’d need to explain
                during an interview or a handoff.
              </p>
              <p>
                I studied computer science at FAST-NUCES. My team’s solar-mapping research gave me
                practice with data quality and evaluation. The projects below show how I apply the
                same care to infrastructure, deployment and defensive security.
              </p>
            </div>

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
