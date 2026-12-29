import { cases, casesIntro, type CaseStudy } from "@/content/ai";
import { Flow, Legend } from "./Flow";
import { Section } from "./Section";

export function Cases() {
  return (
    <Section id="ai" title="AI projects" intro={casesIntro}>
      <Legend />
      <div className="mt-4 divide-y divide-line">
        {cases.map((c) => <Case key={c.id} study={c} />)}
      </div>
    </Section>
  );
}

function Case({ study: c }: { study: CaseStudy }) {
  return (
    <article className="py-12 sm:py-14">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-2xl">{c.name}</h3>
        <p className="text-sm text-muted">{c.status}</p>
      </div>
      <div className="mt-5 grid gap-x-12 gap-y-5 md:grid-cols-2">
        <div><h4 className="font-semibold">The problem</h4><p className="mt-1 text-[#c5cad8]">{c.problem}</p></div>
        <div><h4 className="font-semibold">What it does</h4><p className="mt-1 text-[#c5cad8]">{c.solution}</p></div>
      </div>
      <div className="mt-8"><Flow steps={c.flow} label={`How the ${c.name.toLowerCase()} works`} /></div>
      {c.result && <p className="mt-7 max-w-[70ch]"><span className="font-semibold text-ember">Result so far:</span> {c.result}</p>}
      <details className="fold group mt-6">
        <summary className="w-fit cursor-pointer font-medium text-ember hover:underline">
          <span className="group-open:hidden">Show design notes</span><span className="hidden group-open:inline">Hide design notes</span>
        </summary>
        <div className="mt-5 grid gap-x-12 gap-y-6 md:grid-cols-2">
          <Notes title="Design decisions" items={c.decisions} />
          {c.safety.length > 0 && <Notes title="Quality and safety" items={c.safety} />}
          {c.hardest && <div><h4 className="font-semibold">The hardest part</h4><p className="mt-2 text-[#c5cad8]">{c.hardest}</p></div>}
          <div><h4 className="font-semibold">Built with</h4><p className="mt-2 text-[#c5cad8]">{c.stack.join(", ")}</p></div>
        </div>
      </details>
    </article>
  );
}

function Notes({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-semibold">{title}</h4>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[#c5cad8] marker:text-ember">{items.map((t) => <li key={t}>{t}</li>)}</ul>
    </div>
  );
}
