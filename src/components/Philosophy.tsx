import { principles } from "../data/profile";
import { SectionHead } from "./SectionHead";

export function Philosophy() {
  return (
    <section id="approach" className="border-t border-line py-20 sm:py-24">
      <div className="wrap">
        <SectionHead
          index="04"
          label="Engineering philosophy"
          title="Four rules I keep coming back to."
        />

        <div className="mt-14 grid gap-x-14 gap-y-12 md:grid-cols-2">
          {principles.map((principle) => (
            <div key={principle.index} className="border-t border-line pt-6" data-reveal>
              <div className="flex items-baseline gap-4">
                <span className="font-serif text-[1.5rem] italic leading-none text-accent-soft/80">
                  {principle.index}
                </span>
                <h3 className="text-[1.25rem] font-medium tracking-[-0.025em] text-paper">
                  {principle.title}
                </h3>
              </div>
              <p className="mt-4 max-w-md pl-10 text-[13.5px] leading-[1.75] text-muted">
                {principle.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
