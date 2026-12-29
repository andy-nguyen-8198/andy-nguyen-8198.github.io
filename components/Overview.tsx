import { overview } from "@/content/site";
import { Section } from "./Section";

export function Overview() {
  return (
    <Section id="overview" title="What I do">
      <ul className="grid gap-x-10 gap-y-10 md:grid-cols-3">
        {overview.map((o) => (
          <li key={o.title} className="border-t-2 border-ember pt-5">
            <h3 className="text-xl">{o.title}</h3>
            <p className="mt-2 text-[#c5cad8]">{o.text}</p>
            <a href={o.href} className="mt-3 inline-block font-medium text-ember hover:underline">{o.link}</a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
