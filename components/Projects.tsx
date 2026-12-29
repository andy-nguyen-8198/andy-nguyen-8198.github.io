"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/content/site";
import { ProjectArt } from "./ProjectArt";
import { SpotlightGroup } from "./SpotlightGroup";

const spring = { type: "spring", stiffness: 260, damping: 30 } as const;
const span = { airline: "md:col-span-4", polls: "md:col-span-2", casting: "md:col-span-4", coffee: "md:col-span-2" };

export function Projects() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Project | null>(null);
  const close = () => setActive(null);

  useEffect(() => {
    if (active && !dialog.current?.open) dialog.current?.showModal();
  }, [active]);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <h2 className="text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.1]">Personal projects</h2>
      <SpotlightGroup>
        <ul className="mt-12 grid gap-4 md:grid-cols-6">
          {projects.map((p) => (
            <motion.li key={p.id} className={span[p.id]} whileTap={{ scale: 0.985 }}>
              <motion.button
                type="button"
                layoutId={`card-${p.id}`}
                transition={spring}
                onClick={() => setActive(p)}
                aria-haspopup="dialog"
                style={{ borderRadius: 20 }}
                className="lit lit-edge flex h-full w-full flex-col overflow-hidden text-left"
              >
                <span aria-hidden="true" className="block h-56 w-full shrink-0 sm:h-64"><ProjectArt id={p.id} /></span>
                <span className="block p-6 pt-3 sm:p-7 sm:pt-3">
                  <span className="block text-xl font-semibold tracking-[-0.02em]">{p.name}</span>
                  <span className="mt-1.5 block text-base text-muted">{p.summary}</span>
                </span>
              </motion.button>
            </motion.li>
          ))}
        </ul>
      </SpotlightGroup>

      <dialog
        ref={dialog}
        className="detail"
        aria-labelledby="detail-title"
        onCancel={(e) => { e.preventDefault(); close(); }}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      >
        <AnimatePresence onExitComplete={() => dialog.current?.close()}>
          {active && (
            <motion.article key={active.id} layoutId={`card-${active.id}`} transition={spring} exit={{ opacity: 0 }} style={{ borderRadius: 20 }} className="lit-edge overflow-hidden bg-panel">
              <div aria-hidden="true" className="h-52 sm:h-72"><ProjectArt id={active.id} /></div>
              <motion.div className="p-6 sm:p-9 sm:pt-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.12 }}>
                <div className="flex items-baseline justify-between gap-6">
                  <h3 id="detail-title" className="text-2xl sm:text-3xl">{active.name}</h3>
                  <p className="text-muted">{active.year}</p>
                </div>
                <p className="mt-4 text-[#c5cad8]">{active.details}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Built with">
                  {active.stack.map((s) => <li key={s} className="rounded-full bg-ember/12 px-3 text-sm font-medium leading-7 text-ember">{s}</li>)}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-3 font-semibold">
                  <a href={active.repo} target="_blank" rel="noreferrer" className="rounded-full bg-ink px-6 py-2.5 text-bg transition-colors hover:bg-ember">View the code</a>
                  <button type="button" onClick={close} className="rounded-full px-6 py-2.5 hover:bg-white/8">Close</button>
                </div>
              </motion.div>
            </motion.article>
          )}
        </AnimatePresence>
      </dialog>
    </section>
  );
}
