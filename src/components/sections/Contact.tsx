"use client";

import { useState } from "react";
import { Section } from "@/components/primitives/Section";
import { Reveal } from "@/components/primitives/Reveal";
import { Magnetic } from "@/components/primitives/Magnetic";
import { profile } from "@/content/profile";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard can be blocked by permissions — the mailto link below is
      // always available as the real path, so failing quietly is fine.
    }
  };

  return (
    <Section index="04" title="Contact" id="contact">
      <div className="grid gap-12 sm:grid-cols-12 sm:items-end">
        <Reveal className="sm:col-span-8">
          <p className="text-title max-w-[16ch] text-balance font-medium tracking-tight text-ink">
            Let&apos;s build something.
          </p>
          <a
            href={`mailto:${profile.links.email}`}
            className="mt-8 inline-block font-mono text-lg text-ink-dim underline decoration-line-strong underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent"
          >
            {profile.links.email}
          </a>
        </Reveal>

        <Reveal className="sm:col-span-4 sm:justify-self-end" index={1}>
          <div className="flex flex-wrap gap-3">
            <Magnetic strength={6}>
              <button
                type="button"
                onClick={copyEmail}
                className="rounded-full border border-line px-5 py-2.5 text-sm text-ink-dim transition-colors hover:border-line-strong hover:text-ink"
              >
                {copied ? (
                  <span className="text-signal">Copied ✓</span>
                ) : (
                  "Copy email"
                )}
              </button>
            </Magnetic>
            <Magnetic strength={6}>
              <a
                href={profile.links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-void transition-opacity hover:opacity-90"
              >
                Résumé ↗
              </a>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
