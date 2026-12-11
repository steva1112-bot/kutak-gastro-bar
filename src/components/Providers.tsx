"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** Poštuje prefers-reduced-motion podešavanje korisnika za sve animacije. */
export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
