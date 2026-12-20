import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  /** Two-digit index shown in the eyebrow, e.g. "01". */
  index: string;
  title: string;
  /** Optional right-aligned action, typically a link out. */
  action?: ReactNode;
  children: ReactNode;
  id?: string;
  className?: string;
};

/**
 * The one section shell used across the site: numbered mono eyebrow, a
 * hairline rule, then content. Consistency here is what makes the page read
 * as a system rather than a stack of unrelated blocks.
 */
export function Section({ index, title, action, children, id, className = "" }: Props) {
  return (
    <section id={id} className={`gutter relative z-10 py-24 sm:py-32 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex items-baseline justify-between gap-6">
            <h2 className="flex items-baseline gap-4">
              <span className="label tabular">{index}</span>
              <span className="text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                {title}
              </span>
            </h2>
            {action}
          </div>
          <div className="rule mt-6 mb-12" />
        </Reveal>
        {children}
      </div>
    </section>
  );
}
