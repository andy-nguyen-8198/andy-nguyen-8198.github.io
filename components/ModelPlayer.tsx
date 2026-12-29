"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { models } from "@/content/models";
import { RunFlow } from "./Flow";

const STEP_MS = 3200;

/** Plays an example run through a model, one step at a time, with a note on each step. */
export function ModelPlayer() {
  const box = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const reduced = useReducedMotion();
  const [id, setId] = useState(models[0].id);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const model = models.find((m) => m.id === id)!;
  const last = model.run.length - 1;
  const now = model.run[step];
  const visited = new Set(model.run.slice(0, step + 1).map((r) => r.node));

  // Starts by itself the first time it is seen, and pauses when it leaves the screen.
  useEffect(() => {
    if (!box.current) return;
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) setPlaying(false);
      else if (!started.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        started.current = true;
        setPlaying(true);
      }
    }, { threshold: 0.35 });
    seen.observe(box.current);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => (step < last ? setStep(step + 1) : setPlaying(false)), STEP_MS);
    return () => clearTimeout(t);
  }, [playing, step, last, id]);

  const choose = (next: string) => { started.current = true; setId(next); setStep(0); setPlaying(!reduced); };
  const toggle = () => {
    started.current = true;
    if (!playing && step === last) setStep(0);
    setPlaying(!playing);
  };
  const go = (to: number) => { started.current = true; setPlaying(false); setStep(to); };

  const control = "rounded-full border border-line px-3 py-1.5 text-sm sm:px-4 font-medium transition-colors hover:border-ember hover:text-ember disabled:opacity-40 disabled:hover:border-line disabled:hover:text-ink";

  return (
    <div ref={box}>
      <div role="group" aria-label="Choose a model" className="flex flex-wrap gap-2">
        {models.map((m) => (
          <button key={m.id} type="button" aria-pressed={m.id === id} onClick={() => choose(m.id)} className={`rounded-full border px-4 py-2 text-[0.95rem] font-medium transition-colors ${m.id === id ? "border-ember bg-ember text-bg" : "border-line hover:border-ember"}`}>{m.tab}</button>
        ))}
      </div>

      <div className="mt-6 grid gap-x-12 gap-y-3 md:min-h-24 md:grid-cols-2">
        <p className="text-soft">{model.summary}</p>
        <p className="text-soft"><span className="font-semibold text-ink">Where I use it:</span> {model.usedIn}</p>
      </div>

      <div className="mt-6 rounded-3xl bg-panel p-4 sm:p-8 lg:rounded-[2rem]">
        <p className="text-sm text-muted">Example: <span className="text-ink">{model.example}</span></p>
        <div key={id} className="mt-7">
          <RunFlow
            steps={model.nodes}
            active={now.node}
            visited={visited}
            timer={
              <svg key={step} aria-hidden="true" viewBox="0 0 68 68" className="absolute -inset-1.5 size-[calc(100%+0.75rem)] -rotate-90" fill="none" strokeWidth="3">
                <circle cx="34" cy="34" r="32" className="stroke-flame/30" />
                <circle cx="34" cy="34" r="32" pathLength={1} strokeDasharray="1" className={`stroke-flame ${playing ? "step-timer" : ""}`} style={{ animationDuration: `${STEP_MS}ms` }} />
              </svg>
            }
          />
        </div>

        {/* Every note is laid out in the same cell, so the box is always as tall as the longest one. */}
        <div aria-live={playing ? "off" : "polite"} className="mt-6 grid rounded-xl bg-bg p-5">
          {model.run.map((r, i) => (
            <div key={i} aria-hidden={i !== step} className={`col-start-1 row-start-1 ${i === step ? "" : "invisible"}`}>
              <p className="text-sm text-muted">Step {i + 1} of {model.run.length}</p>
              <p className="mt-1"><span className="font-semibold text-ember">{model.nodes[r.node].label}.</span> {r.does}</p>
              <p className="mt-2 text-sm text-muted">{i === last ? "Result" : "Passes on"}: <span className="font-medium text-ink">{r.passes}</span></p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={toggle} className={`${control} min-w-24`}>{playing ? "Pause" : step === last ? "Run again" : "Play"}</button>
          <button type="button" onClick={() => go(step - 1)} disabled={step === 0} className={control}>Back</button>
          <button type="button" onClick={() => go(step + 1)} disabled={step === last} className={control}>Next</button>
        </div>
      </div>
    </div>
  );
}
