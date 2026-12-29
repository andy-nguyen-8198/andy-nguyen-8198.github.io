"use client";

import { MotionConfig } from "motion/react";

/** Follows the visitor's "reduce motion" system setting for every Motion component. */
export function MotionSettings({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
