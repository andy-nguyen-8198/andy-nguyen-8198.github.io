import { agents } from "@/content/ai";
import { ModelPlayer } from "./ModelPlayer";
import { Section } from "./Section";

export function Agents() {
  return (
    <Section id="agents" title="How I design AI agents" intro={agents.intro}>
      <ModelPlayer />
      <h3 className="mt-16 text-2xl">What I've learned to stick to</h3>
      <dl className="mt-6 grid gap-x-12 gap-y-8 md:grid-cols-2">
        {agents.principles.map((p) => (
          <div key={p.title}><dt className="font-semibold">{p.title}</dt><dd className="mt-1 text-[#c5cad8]">{p.text}</dd></div>
        ))}
      </dl>
    </Section>
  );
}
