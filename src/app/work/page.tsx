import type { Metadata } from "next";
import { Reveal } from "@/components/primitives/Reveal";
import { ProjectRow } from "@/components/sections/ProjectRow";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected engineering projects, with case studies.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <div className="gutter relative z-10 pt-40 pb-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="label mb-6">Index</p>
          <h1 className="text-title max-w-[16ch] font-medium tracking-tight text-ink">
            Things I&apos;ve designed, built, and shipped.
          </h1>
          <div className="rule mt-12 mb-2" />
        </Reveal>

        <div>
          {projects.map((project, i) => (
            <Reveal key={project.slug} index={i}>
              <ProjectRow project={project} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
