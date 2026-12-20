import Link from "next/link";
import { profile } from "@/content/profile";

const SOCIAL = [
  { label: "GitHub", href: profile.links.github },
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "Résumé", href: profile.links.resume },
];

export function Footer() {
  return (
    <footer className="gutter relative z-10 mt-32 border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="label">
          © {new Date().getFullYear()} {profile.name}
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {SOCIAL.map((s) => (
            <Link
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-ink-dim transition-colors hover:text-ink"
            >
              {s.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
