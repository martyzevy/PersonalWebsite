"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Stagger position within a group. Each step adds 60ms. */
  index?: number;
  /** Travel distance in px. Small by default — this should be felt, not seen. */
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "span";
};

/**
 * Scroll reveal. Fires once, well before the element reaches the viewport
 * centre so content is never still animating by the time it's read.
 *
 * Under `prefers-reduced-motion` this renders fully visible with no transform
 * and no transition — never a faded or offset resting state.
 */
export function Reveal({ children, index = 0, y = 14, className, as = "div" }: Props) {
  const reduced = useReducedMotion();
  const Tag = motion[as];

  if (reduced) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{
        duration: 0.75,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </Tag>
  );
}
