"use client";

import { motion } from "motion/react";
import { useId } from "react";
import type { Project } from "@/content/site";

const ease = [0.2, 0.8, 0.2, 1] as const;
const seen = { once: true, amount: 0.6 } as const;

const routes = [
  { d: "M70 210 Q200 40 360 120", delay: 0 },
  { d: "M360 120 Q470 40 590 170", delay: -2.6 },
  { d: "M170 90 Q330 250 520 235", delay: -4.700 },
];
const airports = [[70, 210], [360, 120], [590, 170], [170, 90], [520, 235]];

function Airline() {
  const id = useId();
  return (
    <svg viewBox="0 0 660 280" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <pattern id={`${id}dots`} width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#2b3247" /></pattern>
        <radialGradient id={`${id}fade`}><stop stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <mask id={`${id}mask`}><ellipse cx="330" cy="140" rx="360" ry="170" fill={`url(#${id}fade)`} /></mask>
      </defs>
      <rect width="660" height="280" fill={`url(#${id}dots)`} mask={`url(#${id}mask)`} />
      {routes.map((r) => (
        <g key={r.d}>
          <motion.path d={r.d} fill="none" stroke="#ff9a52" strokeWidth="1.600" strokeLinecap="round" initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 0.75 }} viewport={seen} transition={{ duration: 1.8, ease }} />
          <path d="M8 0 -6 -5.500 -3 0 -6 5.500z" fill="#fff" className="plane" style={{ offsetPath: `path("${r.d}")`, animationDelay: `${r.delay}s` }} />
        </g>
      ))}
      {airports.map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="10" fill="#ff9a52" opacity="0.18" /><circle cx={x} cy={y} r="3.600" fill="#ffd9b0" /></g>)}
    </svg>
  );
}

function Polls() {
  return (
    <div className="flex h-full flex-col justify-center gap-3 px-7 text-sm font-medium">
      {[["Option one", 68], ["Option two", 32]].map(([label, value], i) => (
        <div key={label} className="relative overflow-hidden rounded-xl bg-white/5 px-4 py-3">
          <motion.div className={`absolute inset-0 origin-left ${i ? "bg-white/8" : "bg-ember/85"}`} initial={{ scaleX: 0 }} whileInView={{ scaleX: Number(value) / 100 }} viewport={seen} transition={{ duration: 1.1, delay: 0.2 + i * 0.15, ease }} />
          <span className={`relative ${i ? "" : "text-bg"}`}>{label}</span>
        </div>
      ))}
    </div>
  );
}

function Coffee() {
  const id = useId();
  const layers = [["#5b2f1a", 58], ["#c98a5b", 44], ["#f4e6d6", 30]] as const;
  return (
    <motion.svg viewBox="0 0 240 200" className="h-full w-full" initial="empty" whileInView="full" viewport={{ once: true, amount: 0.3 }}>
      <defs><clipPath id={`${id}cup`}><path d="M70 34h100l-10 124a10 10 0 0 1-10 9H90a10 10 0 0 1-10-9z" /></clipPath></defs>
      <g clipPath={`url(#${id}cup)`}>
        <rect width="240" height="200" fill="#ffffff" opacity="0.05" />
        {layers.map(([fill, h], i) => {
          const y = 167 - layers.slice(0, i + 1).reduce((sum, l) => sum + l[1], 0);
          return (
            <motion.rect key={fill} x="60" y={y} width="120" height={h + 1} fill={fill} style={{ originY: 1 }} variants={{ empty: { scaleY: 0 }, full: { scaleY: 1 } }} transition={{ duration: 0.8, delay: 0.3 + i * 0.35, ease }} />
          );
        })}
      </g>
      <path d="M70 34h100l-10 124a10 10 0 0 1-10 9H90a10 10 0 0 1-10-9z" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="2" />
    </motion.svg>
  );
}

function Casting() {
  const calls = [["GET", "/actors", "get:actors"], ["GET", "/movies", "get:movies"], ["GET", "/actors/1", "get:actors-info"]];
  return (
    <div className="flex h-full flex-col justify-center gap-2.5 px-7 font-mono text-[0.82rem] sm:text-sm">
      {calls.map(([verb, path, permission], i) => (
        <motion.div key={path} className="flex items-center gap-4 rounded-xl bg-white/5 px-4 py-2.5" initial={{ opacity: 0, x: -28 }} whileInView={{ opacity: 1, x: 0 }} viewport={seen} transition={{ duration: 0.6, delay: 0.1 + i * 0.16, ease }}>
          <span className="text-ember">{verb}</span><span>{path}</span><span className="ml-auto text-muted max-sm:hidden">{permission}</span>
        </motion.div>
      ))}
    </div>
  );
}

const art = { airline: Airline, polls: Polls, coffee: Coffee, casting: Casting };

export function ProjectArt({ id }: { id: Project["id"] }) {
  const Art = art[id];
  return <Art />;
}
