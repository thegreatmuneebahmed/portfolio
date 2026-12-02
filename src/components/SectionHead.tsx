type Props = {
  index: string;
  label: string;
  title: string;
  intro?: string;
};

export function SectionHead({ index, label, title, intro }: Props) {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-3">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] tracking-[0.1em] text-accent-soft">{index}</span>
          <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
          <span className="eyebrow">{label}</span>
        </div>
      </div>
      <div className="lg:col-span-9">
        <h2 className="section-title max-w-3xl">{title}</h2>
        {intro ? <p className="lead mt-5 max-w-2xl">{intro}</p> : null}
      </div>
    </div>
  );
}
