import { certificates, education } from "@/content/site";
import { Section } from "./Section";

export function Learning() {
  return (
    <Section id="learning" title="Certificates and education">
      <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
        {certificates.map((c) => (
          <div key={c.issuer}>
            <div className="flex items-baseline justify-between gap-6 border-b border-line pb-3">
              <h3 className="text-lg">{c.issuer}</h3>
              <p className="shrink-0 text-sm text-muted">{c.issued}</p>
            </div>
            <ul className="mt-3">
              {c.items.map((item) => (
                <li key={item.url}>
                  <a href={item.url} target="_blank" rel="noreferrer" className="flex items-baseline justify-between gap-6 py-1.5 text-[#c5cad8] transition-colors hover:text-ember">
                    {item.name}<span aria-hidden="true" className="text-muted">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h3 className="border-b border-line pb-3 text-lg">Education</h3>
          <ul className="mt-4 space-y-4">
            {education.map((e) => (
              <li key={e.school} className="flex items-baseline justify-between gap-6">
                <p><span className="block text-[#c5cad8]">{e.subject}</span><span className="text-sm text-muted">{e.school}</span></p>
                <p className="shrink-0 text-sm text-muted">{e.period}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
