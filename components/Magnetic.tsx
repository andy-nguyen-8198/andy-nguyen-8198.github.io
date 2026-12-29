"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

/** Lets its child lean toward the pointer from a little before it is touched. */
export function Magnetic({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 200, damping: 15 });
  const y = useSpring(my, { stiffness: 200, damping: 15 });
  return (
    <div
      className="-m-6 w-fit p-6"
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - box.left - box.width / 2) * 0.28);
        my.set((e.clientY - box.top - box.height / 2) * 0.28);
      }}
      onPointerLeave={() => { mx.set(0); my.set(0); }}
    >
      <motion.div style={{ x, y }}>{children}</motion.div>
    </div>
  );
}
