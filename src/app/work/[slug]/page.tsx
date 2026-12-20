import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/primitives/Reveal";
import { ArchitectureDiagram } from "@/components/sections/ArchitectureDiagram";
import { projects, projectBySlug } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title: project.title, description: project.summary, type: "article" },
  };
}

/**
 * Static class strings so Tailwind can see them at build time — an
 * interpolated `sm:grid-cols-${n}` would never be generated.
 */
const COLS = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-4",
} as const;

/** Section heading used throughout the case study body. */
function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="label mb-5">{children}</h2>;
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();

  const { study } = project;
  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="gutter relative z-10 pt-40 pb-8">
      <div className="mx-auto max-w-6xl">
        {/* ── Masthead ─────────────────────────────────────────────────── */}
        <Reveal>
          <Link href="/work" className="label transition-colors hover:text-ink">
            ← Work
          </Link>

          {/* Links straight to the live product when there is one — the
              masthead is the highest-intent click on the page. */}
          <h1 className="text-title mt-8 max-w-[14ch] font-medium tracking-tight text-ink">
            {project.links?.live ? (
              <Link
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-baseline gap-3 transition-colors hover:text-accent"
              >
                {project.title}
                <span
                  aria-hidden
                  className="text-lead text-ink-ghost transition-colors group-hover:text-accent"
                >
                  ↗
                </span>
              </Link>
            ) : (
              project.title
            )}
          </h1>
          <p className="text-lead mt-6 max-w-[46ch] text-ink-dim">{project.summary}</p>

          {project.links?.live && (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3 text-sm font-medium text-void transition-opacity hover:opacity-90"
              >
                Download on the App Store
                <span aria-hidden>↗</span>
              </Link>
            </div>
          )}

          <dl className="mt-12 grid grid-cols-2 gap-8 border-t border-line pt-8 sm:grid-cols-4">
            <div>
              <dt className="label mb-2">Year</dt>
              <dd className="tabular text-sm text-ink">{project.year}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="label mb-2">Stack</dt>
              <dd className="text-sm text-ink">{project.stack.join(" · ")}</dd>
            </div>
            <div>
              <dt className="label mb-2">Links</dt>
              <dd className="flex flex-col gap-1">
                {project.links?.live && (
                  <Link
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-ink transition-colors hover:text-accent"
                  >
                    Live ↗
                  </Link>
                )}
                {project.links?.github && (
                  <Link
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-ink transition-colors hover:text-accent"
                  >
                    Source ↗
                  </Link>
                )}
                {!project.links?.live && !project.links?.github && (
                  <span className="text-sm text-ink-ghost">Private</span>
                )}
              </dd>
            </div>
          </dl>
        </Reveal>

        {project.screenshots && project.screenshots.length > 0 && (
          <Reveal className="mt-16">
            <ul className="-mx-[var(--spacing-gutter)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--spacing-gutter)] pb-4 sm:gap-6">
              {project.screenshots.map((src, i) => (
                <li key={src} className="w-[58vw] max-w-[260px] shrink-0 snap-start">
                  <Image
                    src={src}
                    alt={`${project.title} app screenshot ${i + 1}`}
                    width={900}
                    height={1950}
                    sizes="260px"
                    className="h-auto w-full rounded-[1.75rem] border border-line"
                  />
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        {study ? (
          <div className="mt-24 space-y-24">
            {/* ── Results ────────────────────────────────────────────────── */}
            {study.results && study.results.length > 0 && (
              <Reveal>
                <div
                  className={`grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line ${
                    // Track count follows the data so a short list never
                    // leaves an empty cell sitting in the grid.
                    COLS[Math.min(study.results.length, 4) as 1 | 2 | 3 | 4]
                  }`}
                >
                  {study.results.map((r) => (
                    <div key={r.label} className="bg-canvas p-6">
                      <p className="tabular text-3xl font-medium tracking-tight text-ink">
                        {r.value}
                      </p>
                      <p className="label mt-2">{r.label}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            )}

            {/* ── Problem ────────────────────────────────────────────────── */}
            <Reveal>
              <div className="grid gap-8 sm:grid-cols-12">
                <div className="sm:col-span-3">
                  <Heading>The problem</Heading>
                </div>
                <div className="sm:col-span-9">
                  {study.problem.map((p, i) => (
                    <p key={i} className="mb-5 max-w-[62ch] text-[17px] leading-[1.7] text-ink-dim">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* ── Approach ───────────────────────────────────────────────── */}
            <Reveal>
              <div className="grid gap-8 sm:grid-cols-12">
                <div className="sm:col-span-3">
                  <Heading>Approach</Heading>
                </div>
                <div className="sm:col-span-9">
                  {study.approach.map((p, i) => (
                    <p key={i} className="mb-5 max-w-[62ch] text-[17px] leading-[1.7] text-ink-dim">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* ── Architecture ───────────────────────────────────────────── */}
            {/* Full width rather than the 3/9 split the prose sections use —
                a horizontal flow diagram needs the whole measure. */}
            {study.architecture && study.architecture.length > 0 && (
              <div>
                <Reveal>
                  <Heading>Architecture</Heading>
                </Reveal>
                <ArchitectureDiagram nodes={study.architecture} />
              </div>
            )}

            {/* ── Features ───────────────────────────────────────────────── */}
            {study.features && study.features.length > 0 && (
              <div>
                <Reveal>
                  <Heading>Features</Heading>
                </Reveal>
                <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
                  {study.features.map((f, i) => (
                    <Reveal as="div" key={f.name} index={i} className="bg-canvas p-6">
                      <p className="font-medium tracking-tight text-ink">{f.name}</p>
                      <p className="mt-2 max-w-[46ch] text-[15px] leading-relaxed text-ink-faint">
                        {f.detail}
                      </p>
                    </Reveal>
                  ))}
                </div>
              </div>
            )}

            {/* ── Decisions ──────────────────────────────────────────────── */}
            {study.decisions && study.decisions.length > 0 && (
              <div className="grid gap-8 sm:grid-cols-12">
                <div className="sm:col-span-3">
                  <Reveal>
                    <Heading>Decisions</Heading>
                  </Reveal>
                </div>
                <ul className="sm:col-span-9">
                  {study.decisions.map((d, i) => (
                    <Reveal as="li" key={i} index={i} className="border-t border-line py-6">
                      <p className="max-w-[62ch] text-[17px] leading-relaxed text-ink">
                        {d.choice}
                      </p>
                      <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-ink-faint">
                        {d.why}
                      </p>
                    </Reveal>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          <Reveal>
            <p className="mt-24 max-w-[52ch] text-[17px] leading-[1.7] text-ink-faint">
              A full write-up for this one is still in progress. In the meantime the
              source and demo links above are the best place to look.
            </p>
          </Reveal>
        )}

        {/* ── Next project ───────────────────────────────────────────────── */}
        <Reveal>
          <Link
            href={`/work/${next.slug}`}
            className="group mt-32 flex items-baseline justify-between gap-6 border-t border-line pt-8"
          >
            <span>
              <span className="label">Next</span>
              <span className="mt-2 block text-2xl font-medium tracking-tight text-ink transition-colors group-hover:text-accent">
                {next.title}
              </span>
            </span>
            <span className="text-ink-faint transition-transform group-hover:translate-x-1" aria-hidden>
              →
            </span>
          </Link>
        </Reveal>
      </div>
    </article>
  );
}
