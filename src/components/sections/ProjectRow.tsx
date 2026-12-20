"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { Project } from "@/content/projects";

/**
 * One row in a project list. Deliberately not a card — a full-bleed row with a
 * hairline separator reads as an index, which is what a work list should be.
 */
export function ProjectRow({ project, index }: { project: Project; index: number }) {
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={`/work/${project.slug}`}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className="group relative block border-b border-line"
    >
      {/* Accent wash that wipes in from the left on hover. */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -inset-x-[var(--spacing-gutter)] origin-left bg-linear-to-r from-white/[0.035] to-transparent"
        initial={false}
        animate={{ scaleX: hovered && !reduced ? 1 : 0, opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />

      <div className="relative grid items-baseline gap-x-8 gap-y-3 py-8 sm:grid-cols-12 sm:py-10">
        <span className="label tabular sm:col-span-1">
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="sm:col-span-6">
          <h3 className="flex items-center gap-3 text-2xl font-medium tracking-tight text-ink sm:text-[2rem]">
            {project.title}
            <motion.span
              aria-hidden
              className="text-accent"
              initial={false}
              animate={{
                opacity: hovered ? 1 : 0,
                x: hovered ? 0 : -8,
              }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              ↗
            </motion.span>
          </h3>
          <p className="mt-2 max-w-[46ch] text-[15px] leading-relaxed text-ink-faint">
            {project.summary}
          </p>
        </div>

        <ul className="flex flex-wrap gap-x-4 gap-y-1.5 sm:col-span-4">
          {project.stack.map((tech, ti) => (
            <li key={`${tech}-${ti}`} className="label text-ink-faint">
              {tech}
            </li>
          ))}
        </ul>

        <span className="label tabular sm:col-span-1 sm:justify-self-end">
          {project.year}
        </span>
      </div>
    </Link>
  );
}
