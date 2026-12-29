import { github, linkedin, name } from "@/content/site";
import { Logo } from "./Logo";

const links = [
  { label: "Projects", href: "#ai" },
  { label: "Agents", href: "#agents" },
  { label: "Guides", href: "#guides", wide: true },
  { label: "Experience", href: "#work" },
  { label: "Writing", href: "#writing" },
  { label: "Contact", href: "#contact" },
];

export function Header({ hasWriting }: { hasWriting: boolean }) {
  return (
    <header className="fixed inset-x-0 top-0 z-20 border-b border-white/5 bg-bg/80 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5 text-sm max-[359px]:px-3 font-medium sm:px-8">
        <a href="#top" aria-label={`${name}, back to top`} className="flex shrink-0 items-center gap-2.5 font-semibold hover:text-ember"><Logo className="size-7" /><span className="max-md:hidden">{name}</span></a>
        <ul className="flex items-center gap-7 max-md:gap-3.5 max-[359px]:gap-2.5 max-md:text-[0.8rem] max-[359px]:text-xs">
          {links.filter((l) => hasWriting || l.href !== "#writing").map((l) => (
            <li key={l.href} className={l.wide ? "max-md:hidden" : undefined}><a href={l.href} className="block whitespace-nowrap py-2 text-[#c5cad8] transition-colors hover:text-ember">{l.label}</a></li>
          ))}
          <li className="max-md:hidden"><a href={linkedin} target="_blank" rel="noreferrer" className="block py-2 text-[#c5cad8] transition-colors hover:text-ember">LinkedIn</a></li>
          <li className="max-md:hidden"><a href={github} target="_blank" rel="noreferrer" className="block py-2 text-[#c5cad8] transition-colors hover:text-ember">GitHub</a></li>
        </ul>
      </nav>
    </header>
  );
}
