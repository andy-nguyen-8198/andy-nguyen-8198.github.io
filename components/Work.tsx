import { about, jobs } from "@/content/site";
import { Section } from "./Section";

export function Work() {
  return (
    <Section id="work" title="Experience" intro={about}>
      <ol className="border-t border-line">
        {jobs.map((job) => (
          <li key={job.period} className="border-b border-line">
            <details className="fold group">
              <summary className="grid cursor-pointer gap-x-8 gap-y-1 py-6 md:grid-cols-[13rem_1fr_1.5rem]">
                <span className="text-sm leading-7 text-muted">{job.period}</span>
                <span>
                  <span className="block text-lg font-semibold tracking-[-0.02em] transition-colors group-hover:text-ember">{job.role}</span>
                  <span className="block text-sm text-muted">{job.company}{job.place && `, ${job.place}`}</span>
                  <span className="mt-2 block max-w-[62ch] text-[#c5cad8]">{job.summary}</span>
                </span>
                <span aria-hidden="true" className="text-xl leading-7 text-muted transition-transform group-open:rotate-45 max-md:hidden">+</span>
                <span className="text-sm font-medium text-ember group-open:hidden md:hidden">Show details</span>
              </summary>
              <div className="max-w-[62ch] pb-7 md:ml-60">
                {job.details.length > 0 && (
                  <ul className="mb-3 list-disc space-y-1.5 pl-5 text-[#c5cad8] marker:text-ember">
                    {job.details.map((d) => <li key={d}>{d}</li>)}
                  </ul>
                )}
                <p className="text-muted"><span className="font-medium text-ink">Built with</span> {job.stack.join(", ")}</p>
              </div>
            </details>
          </li>
        ))}
      </ol>
    </Section>
  );
}
