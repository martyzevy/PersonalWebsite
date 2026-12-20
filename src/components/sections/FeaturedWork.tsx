import Link from "next/link";
import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";
import { ProjectRow } from "./ProjectRow";
import { projects } from "@/content/projects";

export function FeaturedWork() {
  return (
    <Section
      index="03"
      title="Selected work"
      id="work"
      action={
        <Link href="/work" className="label transition-colors hover:text-ink">
          All projects ↗
        </Link>
      }
    >
      <div className="border-t border-line">
        {projects.map((project, i) => (
          <Reveal key={project.slug} index={i}>
            <ProjectRow project={project} index={i} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
