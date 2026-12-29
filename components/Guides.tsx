import { guides } from "@/content/guides";
import { Section } from "./Section";

export function Guides() {
  return (
    <Section id="guides" title="What I teach about AI" intro="I make step-by-step video guides on building software with AI. They are in Vietnamese, so here is what each one covers.">
      <div className="space-y-14">
        {guides.map((g) => (
          <article key={g.id} className="grid items-start gap-x-10 gap-y-5 md:grid-cols-2">
            <a href={`https://www.youtube.com/watch?v=${g.id}`} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true" className="block">
              <img src={`/guides/${g.id}.webp`} alt="" width={960} height={540} loading="lazy" className="aspect-video w-full rounded-xl border border-line object-cover transition-colors hover:border-ember" />
            </a>
            <div>
              <h3 className="text-2xl leading-snug">{g.title}</h3>
              <p lang="vi" className="mt-1 text-sm text-muted">{g.original}</p>
              <p className="mt-3 text-[#c5cad8]">{g.summary}</p>
              <ul aria-label="What it covers" className="mt-3 list-disc space-y-1 pl-5 text-[#c5cad8] marker:text-ember">{g.learn.map((l) => <li key={l}>{l}</li>)}</ul>
              <p className="mt-4 flex flex-col gap-y-1 font-medium text-ember">
                <a href={`https://www.youtube.com/watch?v=${g.id}`} target="_blank" rel="noreferrer" className="w-fit hover:underline">Watch the guide<span className="sr-only">: {g.title}</span></a>
                <a href={`https://www.youtube.com/shorts/${g.short.id}`} target="_blank" rel="noreferrer" className="w-fit hover:underline">Under a minute: {g.short.title}</a>
              </p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
