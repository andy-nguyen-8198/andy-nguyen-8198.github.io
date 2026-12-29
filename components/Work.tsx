"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { about, certificates, education, jobs, skills } from "@/content/site";
import { SpotlightGroup } from "./SpotlightGroup";

export function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-28 sm:px-8 sm:py-40">
      <div className="lg:grid lg:grid-cols-[5fr_7fr] lg:gap-20">
        <h2 className="text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.1] lg:sticky lg:top-24 lg:self-start">Where I&rsquo;ve been and what I&rsquo;ve built</h2>
        <div className="mt-10 lg:mt-2">
          <div className="max-w-[60ch] space-y-5 text-lg text-muted">
            {about.map((p) => <p key={p}>{p}</p>)}
          </div>

          <div ref={ref} className="relative mt-16 pl-6 sm:pl-8">
            <div aria-hidden="true" className="absolute inset-y-4 left-0 w-px bg-line" />
            <motion.div aria-hidden="true" style={{ scaleY }} className="absolute inset-y-4 left-0 w-px origin-top bg-ember shadow-[0_0_14px_2px_rgb(255_134_54/0.6)]" />
            <SpotlightGroup>
              <ol className="group/jobs space-y-4">
                {jobs.map((job) => (
                  <li key={job.period} className="lit p-6 transition-opacity duration-300 sm:p-7 pointer-fine:group-hover/jobs:opacity-50 pointer-fine:hover:opacity-100!">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                      <h3 className="text-xl tracking-[-0.02em]">{job.role}</h3>
                      <p className="text-sm text-muted">{job.period}</p>
                    </div>
                    <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1"><span className="font-medium text-ember">{job.company}</span>{job.place && <span className="text-sm text-muted">{job.place}</span>}</p>
                    <p className="mt-4">{job.summary}</p>
                    {job.details.length > 0 && <ul className="mt-3 space-y-1.5 text-base text-muted">
                      {job.details.map((d) => <li key={d} className="relative pl-5 before:absolute before:left-0 before:top-[0.72em] before:size-1.5 before:rounded-full before:bg-ember/70">{d}</li>)}
                    </ul>}
                    {job.stack.length > 0 && (
                      <ul aria-label="Built with" className="mt-5 flex flex-wrap gap-2">
                        {job.stack.map((s) => <li key={s} className="rounded-full bg-white/6 px-3 text-sm leading-7 text-[#c5cad8]">{s}</li>)}
                      </ul>
                    )}
                  </li>
                ))}
              </ol>
            </SpotlightGroup>
          </div>

          <h3 className="mt-20 text-2xl">Education</h3>
          <ul className="mt-6 space-y-5">
            {education.map((e) => (
              <li key={e.school} className="flex flex-wrap items-baseline justify-between gap-x-6">
                <p><span className="block font-medium">{e.subject}</span><span className="text-muted">{e.school}</span></p>
                <p className="text-sm text-muted">{e.period}</p>
              </li>
            ))}
          </ul>

          <h3 className="mt-20 text-2xl">Certificates</h3>
          <div className="mt-6 space-y-8">
            {certificates.map((c) => (
              <div key={c.issuer}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                  <h4 className="font-medium text-ember">{c.issuer}</h4>
                  <p className="text-sm text-muted">{c.issued}</p>
                </div>
                <ul className="mt-2">
                  {c.items.map((item) => (
                    <li key={item.url} className="border-b border-line last:border-0">
                      <a href={item.url} target="_blank" rel="noreferrer" className="flex items-baseline justify-between gap-6 py-2.5 transition-colors hover:text-ember">
                        {item.name}<span aria-hidden="true" className="text-muted">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="ticker mt-28 overflow-hidden" aria-label="Tools I work with" role="group">
        <div className="ticker-track flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0 flex-wrap sm:flex-nowrap max-sm:flex-nowrap">
              {skills.map((s) => <li key={s} className="whitespace-nowrap px-6 text-2xl font-medium tracking-tight text-muted sm:px-9 sm:text-4xl">{s}</li>)}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
