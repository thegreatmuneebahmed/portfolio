import { expertise } from "../data/profile";
import { SectionHead } from "./SectionHead";

export function Expertise() {
  return (
    <section id="expertise" className="border-t border-line py-20 sm:py-24">
      <div className="wrap">
        <SectionHead
          index="02"
          label="Technical expertise"
          title="Six domains, listed as tools rather than ranks."
          intro="These are the layers I have built in, broken down by where they sit in a system. No percentages, no proficiency bars — the project sections show what was actually done with them."
        />

        <ul className="mt-14 border-t border-line">
          {expertise.map((domain) => (
            <li
              key={domain.index}
              className="group grid gap-4 border-b border-line py-7 transition-colors hover:bg-surface/40 lg:grid-cols-12 lg:items-baseline lg:gap-6 lg:px-2"
            >
              <div className="lg:col-span-1">
                <span className="font-mono text-[10.5px] tracking-[0.1em] text-faint transition-colors group-hover:text-accent-soft">
                  {domain.index}
                </span>
              </div>

              <div className="lg:col-span-4">
                <h3 className="text-[1.15rem] font-medium tracking-[-0.02em] text-paper">
                  {domain.domain}
                </h3>
                <p className="mt-1.5 max-w-xs text-[12.5px] leading-relaxed text-faint lg:max-w-none">
                  {domain.note}
                </p>
              </div>

              <div className="lg:col-span-7">
                <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] tracking-[0.04em] text-muted">
                  {domain.technologies.map((technology) => (
                    <li key={technology} className="flex items-center gap-5">
                      <span className="h-1 w-1 bg-line-strong" aria-hidden="true" />
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
