"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { github, intro, name, nickname, role } from "@/content/site";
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
      <motion.div style={{ y, opacity }} className="flex flex-col items-center px-5 pt-[11svh] text-center">
        <h1 className="name font-bold leading-[1.02] tracking-[-0.055em]">
          {name.split(" ").map((word, i) => <span key={word}>{i > 0 && " "}<span className="focus-in inline-block" style={delay(i)}>{word}</span></span>)}
        </h1>
        <p className="focus-in mt-3 text-lg text-[#c5cad8]" style={delay(2)}>Call me {nickname}</p>
        <p className="focus-in mt-2 text-xl font-semibold text-ember sm:text-2xl" style={delay(2)}>{role}</p>
        <p className="focus-in mt-3 max-w-[42ch] text-lg text-[#c5cad8]" style={delay(3)}>{intro}</p>
        <div className="focus-in mt-7 flex flex-wrap items-center justify-center gap-4" style={delay(4)}>
          <Magnetic>
            <a href="#projects" className="block rounded-full bg-ink px-7 py-3 font-semibold text-bg transition-colors hover:bg-ember">See my projects</a>
          </Magnetic>
          <Magnetic>
            <a href={github} target="_blank" rel="noreferrer" className="block rounded-full bg-bg/60 px-7 py-3 font-semibold ring-1 ring-white/20 backdrop-blur transition-colors hover:ring-ember">GitHub</a>
          </Magnetic>
        </div>
      </motion.div>
    </section>
  );
}
