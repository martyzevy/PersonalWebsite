"use client";

import { motion, useReducedMotion } from "motion/react";

type Node = { node: string; detail: string };

/**
 * Renders a linear data-flow diagram that assembles itself as it scrolls into
 * view — boxes fade up in sequence, connectors draw between them.
 *
 * Stacks vertically on narrow screens; the connector orientation follows.
 */
export function ArchitectureDiagram({ nodes }: { nodes: Node[] }) {
  const reduced = useReducedMotion();

  return (
    <ol className="flex flex-col gap-0 lg:flex-row lg:items-stretch">
      {nodes.map((n, i) => (
        <li key={n.node} className="flex min-w-0 flex-1 flex-col lg:flex-row lg:items-center">
          <motion.div
            className="min-w-0 flex-1 rounded-lg border border-line bg-raised/60 p-5"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{
              duration: 0.55,
              delay: i * 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="mb-2 flex items-baseline gap-2.5">
              <span className="label tabular text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-mono text-sm text-ink">{n.node}</span>
            </div>
            <p className="text-[13px] leading-relaxed text-ink-faint">{n.detail}</p>
          </motion.div>

          {i < nodes.length - 1 && (
            <div
              className="relative flex h-8 shrink-0 items-center justify-center lg:h-auto lg:w-10 lg:self-center"
              aria-hidden
            >
              {/* Vertical on mobile, horizontal on desktop. */}
              <motion.span
                className="absolute bg-line-strong lg:hidden"
                style={{ width: 1, height: "100%", transformOrigin: "top" }}
                initial={reduced ? false : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.18 + 0.4 }}
              />
              <motion.span
                className="absolute hidden bg-line-strong lg:block"
                style={{ height: 1, width: "100%", transformOrigin: "left" }}
                initial={reduced ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.18 + 0.4 }}
              />
              <motion.span
                className="relative text-[11px] text-ink-ghost"
                initial={reduced ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.18 + 0.7 }}
              >
                <span className="lg:hidden">↓</span>
                <span className="hidden lg:inline">→</span>
              </motion.span>
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
