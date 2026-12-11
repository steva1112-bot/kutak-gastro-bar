"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

const variants: Variants = {
  hidden: (y: number) => ({ opacity: 0, y }),
  show: { opacity: 1, y: 0 },
};

type Props = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "span" | "p" | "h2";
  amount?: number;
};

/** Diskretno pojavljivanje elementa prilikom skrolovanja. */
export function Reveal({ children, delay = 0, y = 28, className, as = "div", amount = 0.25 }: Props) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      custom={y}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </Tag>
  );
}
