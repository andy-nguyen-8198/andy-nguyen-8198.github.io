import { github, linkedin, socials } from "@/content/site";
import { Magnetic } from "./Magnetic";

export function Contact() {
  return (
    <section id="contact" className="night relative isolate bg-bg flex flex-col items-center justify-center overflow-hidden px-5 py-28 text-center sm:py-36">
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-[75%] bg-[radial-gradient(55%_90%_at_50%_115%,#ff8636,#7a3010_38%,transparent_72%)] opacity-80" />
      <h2 className="max-w-[14ch] text-[clamp(2.2rem,5vw,3.75rem)] font-bold leading-[1.04] tracking-[-0.05em]">Have something in mind?</h2>
      <p className="mt-6 max-w-[40ch] text-lg text-soft">Send me a message on LinkedIn, or have a look around my code on GitHub.</p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
        <Magnetic>
          <a href={linkedin} target="_blank" rel="noreferrer" className="block rounded-full bg-ink px-9 py-4 text-lg font-semibold text-bg transition-colors hover:bg-ember">Connect on LinkedIn</a>
        </Magnetic>
        <Magnetic>
          <a href={github} target="_blank" rel="noreferrer" className="block rounded-full bg-bg/60 px-9 py-4 text-lg font-semibold ring-1 ring-white/20 backdrop-blur transition-colors hover:ring-ember">Find me on GitHub</a>
        </Magnetic>
      </div>
      <p className="mt-12 text-soft">Find me on</p>
      <ul className="mt-2 flex flex-wrap justify-center gap-x-8">
        {socials.map((s) => (
          <li key={s.name}><a href={s.url} target="_blank" rel="noreferrer" className="block py-2 text-lg font-semibold underline decoration-ember decoration-2 underline-offset-4 transition-colors hover:text-ember">{s.name}</a></li>
        ))}
      </ul>
    </section>
  );
}
