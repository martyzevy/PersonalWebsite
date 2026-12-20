import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/primitives/Reveal";
import { Portrait } from "@/components/primitives/Portrait";
import { personal } from "@/content/personal";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "About",
  description: profile.intro,
  alternates: { canonical: "/about" },
};

const CONNECT = [
  { label: "Email", href: `mailto:${profile.links.email}`, value: profile.links.email },
  { label: "GitHub", href: profile.links.github, value: `@${profile.links.githubUsername}` },
  { label: "LinkedIn", href: profile.links.linkedin, value: "martinestrin" },
  { label: "Résumé", href: profile.links.resume, value: "PDF ↗" },
];

export default function AboutPage() {
  return (
    <div className="gutter relative z-10 pt-40 pb-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="label mb-6">About</p>
          <h1 className="text-title max-w-[14ch] font-medium tracking-tight text-ink">
            {profile.name}
          </h1>
          <div className="rule mt-12 mb-16" />
        </Reveal>

        <div className="grid gap-16 sm:grid-cols-12">
          <div className="sm:col-span-7">
            {profile.bio.map((para, i) => (
              <Reveal key={i} index={i}>
                <p className="mb-6 max-w-[62ch] text-[17px] leading-[1.7] text-ink-dim">
                  {para}
                </p>
              </Reveal>
            ))}
          </div>

          <aside className="sm:col-span-4 sm:col-start-9">
            <Reveal>
              <Portrait
                className="mb-12 w-full max-w-[18rem]"
                sizes="(min-width: 640px) 288px, 100vw"
              />
            </Reveal>

            <Reveal index={1}>
              <h2 className="label mb-4">Connect</h2>
              <dl className="border-t border-line">
                {CONNECT.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-baseline justify-between gap-4 border-b border-line py-3"
                  >
                    <dt className="label">{item.label}</dt>
                    <dd>
                      <Link
                        href={item.href}
                        target={item.href.startsWith("mailto") ? undefined : "_blank"}
                        rel="noopener noreferrer"
                        className="font-mono text-[13px] text-ink-dim transition-colors hover:text-accent"
                      >
                        {item.value}
                      </Link>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal index={2}>
              <h2 className="label mt-12 mb-4">Education</h2>
              <p className="text-sm text-ink">{profile.education.school}</p>
              <p className="mt-1 text-sm text-ink-dim">{profile.education.degree}</p>
              <p className="label mt-2">{profile.education.graduated}</p>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-faint">
                {profile.education.detail}
              </p>
            </Reveal>

            <Reveal index={3}>
              <h2 className="label mt-12 mb-4">Toolkit</h2>
              <div className="space-y-5">
                {profile.stack.map((group) => (
                  <div key={group.group}>
                    <p className="mb-1.5 text-[13px] text-ink-faint">{group.group}</p>
                    <p className="text-sm leading-relaxed text-ink-dim">
                      {group.items.join(", ")}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </aside>
        </div>

        <section id="off-the-clock" className="mt-32 scroll-mt-24 pb-8" aria-labelledby="personal-heading">
          <Reveal>
            <div className="rule mb-12" />
            <p className="label mb-4">Personal</p>
            <h2
              id="personal-heading"
              className="max-w-[16ch] text-3xl font-medium tracking-tight text-ink sm:text-5xl"
            >
              {personal.heading}
            </h2>
            <p className="mt-5 max-w-[52ch] text-[17px] leading-[1.7] text-ink-dim">
              {personal.blurb}
            </p>
          </Reveal>

          <ul className="mt-14 columns-1 gap-6 sm:columns-2 lg:columns-3">
            {personal.photos.map((photo, i) => (
              <Reveal as="li" key={photo.src} index={i % 3} className="mb-6 break-inside-avoid">
                <figure>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 100vw"
                    className="h-auto w-full rounded-xl border border-line"
                  />
                  <figcaption className="label mt-3">{photo.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
