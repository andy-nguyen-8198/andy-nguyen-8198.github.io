import { github } from "@/content/site";
import { Magnetic } from "./Magnetic";

export function Contact() {
  return (
    <section id="contact" className="relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 pb-28 text-center">
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-[75%] bg-[radial-gradient(55%_90%_at_50%_115%,#ff8636,#7a3010_38%,transparent_72%)] opacity-80" />
      <h2 className="max-w-[14ch] text-[clamp(2.8rem,8vw,6.5rem)] font-bold leading-[1.04] tracking-[-0.05em]">Have something in mind?</h2>
      <p className="mt-6 max-w-[40ch] text-lg text-[#c5cad8]">My code is open. Have a look around, or start a conversation there.</p>
      <div className="mt-10">
        <Magnetic>
          <a href={github} target="_blank" rel="noreferrer" className="block rounded-full bg-ink px-9 py-4 text-lg font-semibold text-bg transition-colors hover:bg-ember">Find me on GitHub</a>
        </Magnetic>
      </div>
    </section>
  );
}
