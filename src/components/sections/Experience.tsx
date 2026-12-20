"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";
import { experience } from "@/content/experience";

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.6"],
  });
  // The spine draws downward as the list scrolls past.
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <Section index="02" title="Experience" id="experience">
      <div ref={ref} className="relative">
        {/* Spine — track plus the drawn overlay. */}
        <div className="absolute top-2 bottom-2 left-0 hidden w-px bg-line sm:block" aria-hidden>
          <motion.div
            className="h-full w-full origin-top bg-linear-to-b from-accent to-accent/10"
            style={reduced ? { scaleY: 1 } : { scaleY }}
          />
        </div>

        <ol className="space-y-16 sm:pl-10">
          {experience.map((role, i) => (
            <Reveal as="li" key={`${role.company}-${role.start}`} index={i} className="relative">
              {/* Node on the spine. */}
              <span
                className={`absolute top-2 -left-10 hidden h-[7px] w-[7px] -translate-x-[3px] rounded-full sm:block ${
                  role.current ? "bg-accent" : "bg-ink-ghost"
                }`}
                aria-hidden
              />

              <div className="grid gap-x-10 gap-y-3 sm:grid-cols-12">
                <div className="sm:col-span-3">
                  <p className="label tabular">{role.period}</p>
                  {role.location && (
                    <p className="label mt-1.5 text-ink-ghost">{role.location}</p>
                  )}
                </div>

                <div className="sm:col-span-9">
                  <h3 className="flex flex-wrap items-baseline gap-x-3">
                    <span
                      className={`text-lg font-medium tracking-tight ${
                        role.current ? "text-ink" : "text-ink-dim"
                      }`}
                    >
                      {role.title}
                    </span>
                    <span className="text-ink-ghost">/</span>
                    <span className="text-lg tracking-tight text-ink-dim">{role.company}</span>
                    {role.current && (
                      <span className="label rounded-full border border-accent/40 px-2 py-0.5 text-accent">
                        Current
                      </span>
                    )}
                  </h3>

                  {role.previously && (
                    <p className="label mt-2 text-ink-ghost">{role.previously}</p>
                  )}

                  <ul className="mt-4 space-y-2">
                    {role.points.map((point) => (
                      <li
                        key={point}
                        className="relative max-w-[62ch] pl-5 text-[15px] leading-relaxed text-ink-dim before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-2.5 before:bg-ink-ghost"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>

                  {role.stack && (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {role.stack.map((tech, ti) => (
                        <li
                          key={`${tech}-${ti}`}
                          className="label rounded border border-line px-2 py-1 text-ink-faint"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
