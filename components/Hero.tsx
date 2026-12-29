"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { intro, linkedin, name, nickname, role } from "@/content/site";
import { Magnetic } from "./Magnetic";
import { Terrain } from "./Terrain";

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} id="top" className="relative isolate h-svh min-h-[38rem] overflow-hidden">
      <Terrain />
      <motion.div style={{ y, opacity }} className="flex flex-col items-center px-5 pt-[max(5rem,12svh)] text-center">
        <h1 className="name font-bold leading-[1.02] tracking-[-0.055em]">
          {name.split(" ").map((word, i) => <span key={word}>{i > 0 && " "}<span className="focus-in inline-block" style={delay(i)}>{word}</span></span>)}
        </h1>
        <div className="mt-5 grid grid-cols-[auto_1fr] items-center justify-center gap-x-4 gap-y-3 sm:mt-6 sm:grid-cols-[auto_auto] sm:gap-x-7 sm:text-left">
          <img src="/andy.webp" alt={`Portrait of ${name}`} width={320} height={320} fetchPriority="high" className="focus-in size-[4.5rem] rounded-full ring-2 ring-ember/70 ring-offset-2 ring-offset-bg sm:row-span-2 sm:size-32 sm:ring-offset-4" style={delay(2)} />
          <div className="focus-in text-left sm:self-end" style={delay(2)}>
            <p className="leading-snug text-[#c5cad8] sm:text-lg">Call me {nickname}</p>
            <p className="text-lg font-semibold leading-snug text-ember sm:text-2xl">{role}</p>
          </div>
          <p className="focus-in max-w-[42ch] text-[#c5cad8] max-sm:col-span-2 sm:self-start sm:text-lg sm:leading-snug" style={delay(3)}>{intro}</p>
        </div>
        <div className="focus-in mt-7 flex flex-wrap items-center justify-center gap-4" style={delay(4)}>
          <Magnetic>
            <a href="#ai" className="block rounded-full bg-ink px-7 py-3 font-semibold text-bg transition-colors hover:bg-ember">See my AI projects</a>
          </Magnetic>
          <Magnetic>
            <a href={linkedin} target="_blank" rel="noreferrer" className="block rounded-full bg-bg/60 px-7 py-3 font-semibold ring-1 ring-white/20 backdrop-blur transition-colors hover:ring-ember">LinkedIn</a>
          </Magnetic>
        </div>
      </motion.div>
    </section>
  );
}
