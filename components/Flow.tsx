import type { Step } from "@/content/ai";
import { Icon } from "./Icon";

const look = {
  ai: "bg-flame text-white",
  person: "bg-ink text-white",
  plain: "bg-[#dfe9f8] text-ink",
};

// Written out in full so Tailwind finds the class names.
const columns: Record<number, string> = { 4: "lg:grid-cols-4", 6: "lg:grid-cols-6", 7: "lg:grid-cols-7" };

/** One line with a round stop for each step: left to right on wide screens, top to bottom on small ones. */
export function Flow({ steps, label }: { steps: Step[]; label: string }) {
  return (
    <ol aria-label={label} className={`relative grid lg:-mx-4 lg:py-3 ${columns[steps.length]}`}>
      {steps.map((s, i) => <Stop key={s.label} step={s} first={i === 0} last={i === steps.length - 1} />)}
    </ol>
  );
}

type StopProps = {
  step: Step;
  first: boolean;
  last: boolean;
  /** Only while a run is playing: where this step is in the run. */
  state?: "waiting" | "active" | "done";
  timer?: React.ReactNode;
};

export function Stop({ step: s, first, last, state, timer }: StopProps) {
  const line = state === "active" || state === "done" ? "bg-flame" : "bg-line";
  return (
    <li aria-current={state === "active" ? "step" : undefined} className={`relative flex gap-4 lg:flex-col lg:items-center lg:gap-0 lg:px-2 lg:text-center ${last ? "" : "pb-7 lg:pb-0"}`}>
      {!first && (
        <>
          <span aria-hidden="true" className={`absolute left-[23px] top-[-1.75rem] h-7 w-0.5 transition-colors duration-500 lg:left-[calc(-50%+36px)] lg:right-[calc(50%+36px)] lg:top-[27px] lg:h-0.5 lg:w-auto ${line}`} />
          <svg aria-hidden="true" viewBox="0 0 10 10" className={`absolute left-[18px] top-[-0.7rem] size-3 rotate-90 transition-colors duration-500 lg:left-auto lg:right-[calc(50%+34px)] lg:top-[22px] lg:rotate-0 ${state === "active" || state === "done" ? "text-flame" : "text-[#9fb0cb]"}`}><path d="M2 0l7 5-7 5z" fill="currentColor" /></svg>
        </>
      )}
      <span className={`relative grid size-12 shrink-0 place-items-center rounded-full transition-[opacity,scale] duration-300 lg:size-14 ${look[s.kind ?? "plain"]} ${state === "waiting" ? "opacity-35" : ""} ${state === "active" ? "scale-110" : ""}`}>
        <Icon name={s.icon} className="size-6 lg:size-[1.6rem]" />
        {timer}
      </span>
      <span className={`self-center transition-opacity duration-300 lg:mt-4 lg:self-auto ${state === "waiting" ? "opacity-65" : ""}`}>
        <span className="block font-semibold leading-snug">{s.label}</span>
        {s.note && <span className="mt-1 block text-sm leading-snug text-muted">{s.note}</span>}
        {s.kind && <span className="sr-only">{s.kind === "ai" ? "(uses an AI model)" : "(done by a person)"}</span>}
      </span>
    </li>
  );
}

/** The same stops while an example run plays. */
export function RunFlow({ steps, active, visited, timer }: { steps: Step[]; active: number; visited: Set<number>; timer?: React.ReactNode }) {
  return (
    <ol className={`relative grid lg:py-3 ${columns[steps.length]}`}>
      {steps.map((s, i) => (
        <Stop key={s.label} step={s} first={i === 0} last={i === steps.length - 1} state={i === active ? "active" : visited.has(i) ? "done" : "waiting"} timer={i === active ? timer : undefined} />
      ))}
    </ol>
  );
}

export function Legend() {
  return (
    <ul aria-hidden="true" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
      <li className="flex items-center gap-2"><span className="size-3.5 rounded-full bg-flame" />Uses an AI model</li>
      <li className="flex items-center gap-2"><span className="size-3.5 rounded-full bg-ink" />Done by a person</li>
      <li className="flex items-center gap-2"><span className="size-3.5 rounded-full bg-[#dfe9f8] ring-1 ring-inset ring-[#9fb0cb]" />Plain code or data</li>
    </ul>
  );
}
