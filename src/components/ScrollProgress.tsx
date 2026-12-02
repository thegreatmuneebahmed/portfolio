import { useScrollProgress } from "../lib/hooks";

export function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[2px] bg-transparent"
    >
      <div
        className="h-full origin-left bg-accent-soft/80"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
