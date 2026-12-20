import Image from "next/image";
import { profile } from "@/content/profile";

type Props = {
  /** Sizing lives with the caller — this component only owns the treatment. */
  className?: string;
  /** Must match the rendered width so the browser picks the right source. */
  sizes: string;
  /** Set on the hero instance only; it's above the fold. */
  priority?: boolean;
};

/**
 * Portrait with the site's treatment: hairline border, and a scrim that fades
 * the bottom edge into the page so the photo sits in the dark canvas instead
 * of on top of it.
 */
export function Portrait({ className = "", sizes, priority = false }: Props) {
  return (
    <div className={`relative overflow-hidden rounded-lg border border-line ${className}`}>
      <Image
        src={profile.portrait.src}
        alt={profile.portrait.alt}
        width={profile.portrait.width}
        height={profile.portrait.height}
        sizes={sizes}
        priority={priority}
        className="h-full w-full object-cover"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-canvas/55 via-transparent to-transparent"
      />
    </div>
  );
}
