"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { Fragment, useRef, type ReactNode } from "react";
import { profile } from "@/content/profile";
import { Magnetic } from "@/components/primitives/Magnetic";
import { Portrait } from "@/components/primitives/Portrait";

/**
 * Splits a string into words that slide up from behind a mask, without
 * breaking normal wrapping.
 *
 * `gradient` applies the ink fade to each word rather than to the heading:
 * `background-clip: text` does not paint through the `overflow-hidden`
 * wrappers, so a gradient set on an ancestor renders as invisible text.
 */
function Words({
  text,
  delay = 0,
  className = "",
  gradient = false,
}: {
  text: string;
  delay?: number;
  className?: string;
  gradient?: boolean;
}) {
  const reduced = useReducedMotion();
  const words = text.split(" ");

  return (
    <span className={className}>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <motion.span
              className={`inline-block ${gradient ? "ink-fade" : ""}`}
              initial={reduced ? false : { y: "105%" }}
              animate={{ y: 0 }}
              transition={{
                duration: 1.05,
                delay: delay + i * 0.055,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
          {/* A breaking space between masks, not inside one — a trailing
              space within an inline-block is trimmed, and an NBSP inside
              would stop the headline from wrapping. */}
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}

/** Slides a whole string up from behind a mask — one unit, not per word. */
function Rise({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <span className="block overflow-hidden pb-[0.15em]">
      <motion.span
        className="block"
        initial={reduced ? false : { y: "115%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * `role @ org` — the org half carries full contrast so the eye lands on the
 * name. Lines without an "@" render as a single dim run.
 */
function ShorthandLine({ text }: { text: string }) {
  const [prefix, org] = text.split(/\s@\s/);
  return (
    <>
      <span className="text-ink-faint">{prefix}</span>
      {org && (
        <>
          <span className="text-ink-ghost"> @ </span>
          <span className="text-ink">{org}</span>
        </>
      )}
    </>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Hero drifts up and dissolves slightly slower than the scroll — parallax
  // that reads as depth rather than as an effect.
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  // Anchored from the top with explicit padding rather than bottom-aligned in
  // a min-height box: under `justify-end` the distance from the fixed nav was
  // a function of window height, so a short window slid the content up
  // underneath it.
  return (
    <section
      ref={ref}
      className="gutter relative z-10 min-h-[80svh] pt-40 pb-24 sm:pt-52"
    >
      <motion.div
        style={reduced ? undefined : { y, opacity }}
        className="mx-auto w-full max-w-6xl"
      >
        {/* Two columns from the very top so the portrait's top edge lines up
            with the eyebrow rather than starting partway down the hero. */}
        <div className="grid gap-10 sm:grid-cols-12 sm:items-start">
          <div className="sm:col-span-9">
            {/* Explicit type styles rather than `.label` — this eyebrow runs
                larger than the metadata labels used elsewhere. */}
            <motion.p
              className="mb-10 font-mono text-sm tracking-[0.16em] text-ink-dim uppercase sm:text-base"
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              {profile.role}
            </motion.p>

            <h1 className="text-display mb-10 max-w-[14ch] font-medium text-ink">
              <Words text={profile.name} delay={0.2} gradient />
            </h1>

            <ul className="space-y-2.5 font-mono text-[15px] leading-relaxed tracking-tight sm:text-base">
              {profile.hero.lines.map((line, i) => (
                <li key={line.text}>
                  <Rise delay={0.5 + i * 0.09}>
                    <span className="flex items-baseline gap-3">
                      <span aria-hidden className="w-5 shrink-0">
                        {line.icon}
                      </span>
                      <ShorthandLine text={line.text} />
                    </span>
                  </Rise>
                </li>
              ))}
            </ul>

            <motion.div
              className="mt-10 flex flex-wrap items-center gap-3"
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.1 }}
            >
              <Magnetic strength={8}>
                <a
                  href="#work"
                  className="inline-flex items-center gap-2.5 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-void transition-opacity hover:opacity-90"
                >
                  Selected work
                  <span aria-hidden>↓</span>
                </a>
              </Magnetic>

              <Magnetic strength={8}>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent("palette:open"))}
                  className="inline-flex items-center gap-2.5 rounded-full border border-line px-5 py-2.5 text-sm text-ink-dim transition-colors hover:border-line-strong hover:text-ink"
                >
                  Search everything
                  <kbd className="font-mono text-[11px] text-ink-faint">⌘K</kbd>
                </button>
              </Magnetic>
            </motion.div>
          </div>

          {/* No `justify-self-end` on this column: that shrink-wraps the grid
              item, leaving `w-full` on the portrait to resolve against a
              content-sized box instead of the track. Stretching fills it. */}
          <motion.div
            className="sm:col-span-3"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Employer and city both live in the shorthand stack now, so
                this column is the portrait alone and can run larger. */}
            <Portrait
              className="w-48 sm:w-full"
              sizes="(min-width: 1024px) 260px, (min-width: 640px) 200px, 192px"
              priority
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
