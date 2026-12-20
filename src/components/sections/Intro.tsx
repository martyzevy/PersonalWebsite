import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";
import { profile } from "@/content/profile";

export function Intro() {
  return (
    <Section index="01" title="Now">
      <div className="grid gap-12 sm:grid-cols-12">
        <Reveal className="sm:col-span-7">
          <p className="text-lead max-w-[46ch] text-balance text-ink">{profile.intro}</p>
        </Reveal>

        <div className="sm:col-span-5">
          <dl className="grid grid-cols-2 gap-x-8 gap-y-8">
            {profile.stack.map((group, i) => (
              <Reveal key={group.group} index={i}>
                <dt className="label mb-3">{group.group}</dt>
                <dd>
                  <ul className="space-y-1.5">
                    {group.items.map((item) => (
                      <li key={item} className="text-sm text-ink-dim">
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
