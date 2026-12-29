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
    <section ref={ref} id="top" className="night relative isolate h-svh min-h-[42rem] overflow-hidden">
      <Terrain />
      <motion.div style={{ y, opacity }} className="mx-auto grid max-w-6xl items-center gap-x-12 gap-y-7 px-5 pt-[max(5.5rem,10svh)] max-lg:justify-items-center max-lg:text-center sm:px-8 lg:grid-cols-[1fr_auto]">
        <img src="/andy.webp" alt={`Portrait of ${name}`} width={800} height={800} fetchPriority="high" className="focus-in sun size-[min(13.5rem,30svh)] rounded-full object-cover sm:size-[min(20rem,36svh)] lg:order-last lg:mr-4 lg:size-[min(29rem,54svh)]" style={delay(1)} />
        <div>
          <h1 className="name font-bold leading-[1.04] tracking-[-0.055em]">
            {name.split(" ").map((word, i) => <span key={word}>{i > 0 && " "}<span className="focus-in inline-block" style={delay(i)}>{word}</span></span>)}
          </h1>
          <p className="focus-in mt-4 text-lg font-semibold leading-snug text-ember sm:text-2xl lg:mt-6" style={delay(2)}>{role}</p>
          <p className="focus-in mt-2 max-w-[42ch] text-balance max-lg:mx-auto leading-snug text-soft sm:text-lg" style={delay(3)}>{intro} Call me {nickname}.</p>
          <div className="focus-in mt-6 flex flex-wrap items-center gap-3 max-lg:justify-center sm:gap-4" style={delay(4)}>
            <Magnetic>
              <a href="#ai" className="block rounded-full bg-ink px-6 py-3 font-semibold text-bg transition-colors hover:bg-ember sm:px-7">See my AI projects</a>
            </Magnetic>
            <Magnetic>
              <a href={linkedin} target="_blank" rel="noreferrer" className="block rounded-full bg-bg/80 px-6 py-3 font-semibold ring-1 ring-white/20 backdrop-blur transition-colors hover:ring-ember sm:px-7">LinkedIn</a>
            </Magnetic>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
