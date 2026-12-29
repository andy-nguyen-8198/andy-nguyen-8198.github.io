import type { Step } from "@/content/ai";

export const look = {
  ai: "border-ember/50 bg-ember/10",
  person: "border-ink bg-ink text-bg",
  plain: "border-line bg-panel",
};

// Written out in full so Tailwind finds the class names.
export const columns: Record<number, string> = { 4: "lg:grid-cols-4", 6: "lg:grid-cols-6", 7: "lg:grid-cols-7" };

/** A process drawn left to right on wide screens and top to bottom on small ones. */
export function Flow({ steps, label }: { steps: Step[]; label: string }) {
  return (
    <ol aria-label={label} className={`grid gap-6 ${columns[steps.length]}`}>
      {steps.map((s, i) => (
        <li key={s.label} className="relative">
          {i > 0 && <FlowArrow />}
          <div className={`h-full rounded-xl border px-4 py-3 lg:px-3 lg:py-4 ${look[s.kind ?? "plain"]}`}>
            <p className="text-[0.95rem] font-semibold leading-snug">{s.label}</p>
            {s.note && <p className={`mt-1 text-sm leading-snug ${s.kind === "person" ? "text-bg/75" : "text-[#b4bacb]"}`}>{s.note}</p>}
            {s.kind && <span className="sr-only">{s.kind === "ai" ? "(uses an AI model)" : "(done by a person)"}</span>}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Sits in the gap before a step: above it on small screens, to its left on wide ones. */
export function FlowArrow({ lit = false }: { lit?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className={`absolute -top-[22px] left-1/2 size-5 -translate-x-1/2 transition-colors duration-300 lg:-left-[22px] lg:top-1/2 lg:-translate-y-1/2 lg:translate-x-0 lg:-rotate-90 ${lit ? "text-ember" : "text-muted"}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 3v13M5.500 11.500 10 16l4.500-4.500" />
    </svg>
  );
}

export function Legend() {
  return (
    <ul aria-hidden="true" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
      <li className="flex items-center gap-2"><span className="size-3.5 rounded border border-ember/50 bg-ember/10" />Uses an AI model</li>
      <li className="flex items-center gap-2"><span className="size-3.5 rounded bg-ink" />Done by a person</li>
      <li className="flex items-center gap-2"><span className="size-3.5 rounded border border-line bg-panel" />Plain code or data</li>
    </ul>
  );
}
