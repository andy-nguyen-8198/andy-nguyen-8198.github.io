import { skills } from "@/content/site";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((group) => (
          <div key={group.name}>
            <dt className="font-semibold text-ember">{group.name}</dt>
            <dd className="mt-3"><ul className="space-y-1 text-[#c5cad8]">{group.items.map((s) => <li key={s}>{s}</li>)}</ul></dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
